<%@ WebHandler Language="C#" Class="CounterHandler" %>
using System;
using System.IO;
using System.Web;

// عدّاد زيارات لحظي. بيخزّن الأرقام في App_Data/counter.txt (مش بيتفتح من المتصفح).
// POST  = زيارة جديدة (بيزوّد المشاهدات، وبيزوّد الزوار لو أول مرة)
// GET   = قراءة الأرقام فقط
public class CounterHandler : IHttpHandler
{
    // لو عايز العدّاد يبدأ من رقم معيّن غيّر القيمتين دول قبل أول تشغيل
    const long SEED_VIEWS = 0;
    const long SEED_VISITORS = 0;

    const string COOKIE = "vc_seen";
    static readonly object Gate = new object();

    public bool IsReusable { get { return true; } }

    public void ProcessRequest(HttpContext ctx)
    {
        ctx.Response.ContentType = "application/json";
        ctx.Response.Cache.SetCacheability(HttpCacheability.NoCache);
        ctx.Response.Cache.SetNoStore();
        try
        {
            string path = ctx.Server.MapPath("~/App_Data/counter.txt");
            bool hit = ctx.Request.HttpMethod == "POST" && !IsBot(ctx.Request.UserAgent);
            bool isNewVisitor = ctx.Request.Cookies[COOKIE] == null;
            long views, visitors;

            lock (Gate)
            {
                Read(path, out views, out visitors);
                if (hit)
                {
                    views++;
                    if (isNewVisitor) visitors++;
                    Write(path, views, visitors);
                }
            }

            if (hit && isNewVisitor)
            {
                HttpCookie c = new HttpCookie(COOKIE, "1");
                c.Expires = DateTime.UtcNow.AddYears(1);
                c.HttpOnly = true;
                c.Path = "/";
                ctx.Response.Cookies.Add(c);
            }

            ctx.Response.Write(string.Format("{{\"views\":{0},\"visitors\":{1}}}", views, visitors));
        }
        catch (Exception)
        {
            ctx.Response.StatusCode = 500;
            ctx.Response.Write("{\"error\":true}");
        }
    }

    static void Read(string path, out long views, out long visitors)
    {
        views = SEED_VIEWS;
        visitors = SEED_VISITORS;
        if (!File.Exists(path)) return;
        string[] p = File.ReadAllText(path).Trim().Split(',');
        long v, u;
        if (p.Length == 2 && long.TryParse(p[0], out v) && long.TryParse(p[1], out u))
        {
            views = v;
            visitors = u;
        }
    }

    static void Write(string path, long views, long visitors)
    {
        Directory.CreateDirectory(Path.GetDirectoryName(path));
        File.WriteAllText(path, views + "," + visitors);
    }

    static bool IsBot(string ua)
    {
        if (string.IsNullOrEmpty(ua)) return true;
        ua = ua.ToLowerInvariant();
        string[] bots = { "bot", "crawl", "spider", "slurp", "preview", "headless", "curl", "wget", "facebookexternalhit", "python-requests" };
        foreach (string b in bots) if (ua.Contains(b)) return true;
        return false;
    }
}
