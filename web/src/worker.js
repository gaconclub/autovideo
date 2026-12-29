// Xưởng Giải Thích — máy chủ nhỏ trên Cloudflare Workers.
// Việc của nó: giữ mật khẩu, nhận kịch bản rồi gọi máy dựng GitHub Actions,
// và liệt kê video đã làm từ GitHub Releases. Nó không tự dựng phim.
//
// Cần đặt trong kho GitHub (Settings -> Secrets and variables -> Actions):
//   GH_PAT        chìa khóa GitHub (quyền Actions + Contents, chỉ kho này)
//   APP_PASSWORD  mật khẩu vào trang web
// Biến REPO nằm trong web/wrangler.toml.
import PAGE from "./page.html";

const WORKFLOW = "dung-phim.yml";

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function tokenDung(env) {
  return sha256("xuong-giai-thich:" + (env.APP_PASSWORD || ""));
}

async function daDangNhap(req, env) {
  const cookie = req.headers.get("Cookie") || "";
  const m = cookie.match(/(?:^|;\s*)xgt=([a-f0-9]{64})/);
  return m && m[1] === (await tokenDung(env));
}

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...extra },
  });
}

function gh(env, path, init = {}) {
  return fetch(`https://api.github.com/repos/${env.REPO}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${env.GH_PAT}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "xuong-giai-thich",
      ...(init.headers || {}),
    },
  });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(PAGE, {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    if (url.pathname === "/api/dang-nhap" && req.method === "POST") {
      const { matKhau } = await req.json().catch(() => ({}));
      if (!env.APP_PASSWORD || matKhau !== env.APP_PASSWORD) {
        return json({ loi: "Sai mật khẩu" }, 401);
      }
      const token = await tokenDung(env);
      return json({ ok: true }, 200, {
        "Set-Cookie": `xgt=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=2592000`,
      });
    }

    if (url.pathname.startsWith("/api/")) {
      if (!(await daDangNhap(req, env))) return json({ loi: "Chưa đăng nhập" }, 401);

      if (url.pathname === "/api/dung" && req.method === "POST") {
        const body = await req.json().catch(() => ({}));
        const script = String(body.script || "").trim();
        if (!script) return json({ loi: "Chưa có kịch bản" }, 400);
        if (script.length > 30000) return json({ loi: "Kịch bản dài quá 30.000 ký tự" }, 400);
        const jobId =
          "phim-" + new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14) +
          "-" + Math.random().toString(36).slice(2, 6);
        const res = await gh(env, `/actions/workflows/${WORKFLOW}/dispatches`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ref: "main",
            inputs: {
              job_id: jobId,
              script,
              phong_cach: String(body.phongCach || ""),
              kho: String(body.kho || ""),
              giong: String(body.giong || ""),
            },
          }),
        });
        if (res.status !== 204) {
          const text = await res.text();
          return json({ loi: `GitHub từ chối dựng phim (${res.status}): ${text.slice(0, 200)}` }, 502);
        }
        return json({ ok: true, jobId });
      }

      if (url.pathname === "/api/video" && req.method === "GET") {
        const res = await gh(env, "/releases?per_page=30");
        if (!res.ok) return json({ loi: `Không đọc được danh sách video (${res.status})` }, 502);
        const releases = await res.json();
        const videos = releases.map((r) => ({
          ten: r.name || r.tag_name,
          ngay: r.published_at,
          tep: (r.assets || []).map((a) => ({
            ten: a.name,
            url: a.browser_download_url,
            kichThuoc: a.size,
          })),
        }));
        return json({ videos });
      }

      if (url.pathname === "/api/trang-thai" && req.method === "GET") {
        const res = await gh(env, `/actions/workflows/${WORKFLOW}/runs?per_page=5`);
        if (!res.ok) return json({ loi: `Không đọc được trạng thái (${res.status})` }, 502);
        const data = await res.json();
        const runs = (data.workflow_runs || []).map((r) => ({
          ten: r.name,
          trangThai: r.status,
          ketQua: r.conclusion,
          luc: r.created_at,
          url: r.html_url,
        }));
        return json({ runs });
      }
    }

    return new Response("Không tìm thấy trang", { status: 404 });
  },
};
