// make_sitemap.cpp — يولّد sitemap.xml من قايمة الأخبار في posts.js
// C++17 + المكتبة القياسية فقط (من غير أي مكتبات خارجية)
//
// البناء:   g++ -std=c++17 -O2 make_sitemap.cpp -o make_sitemap
//           (على Termux:  clang++ -std=c++17 -O2 make_sitemap.cpp -o make_sitemap)
// التشغيل:  ./make_sitemap                       (بيقرأ posts.js ويكتب sitemap.xml)
//           ./make_sitemap posts.js sitemap.xml  (بمسارات مخصصة)

#include <algorithm>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <regex>
#include <string>
#include <vector>

namespace {

const std::string BASE = "https://omar-rashadooz.github.io/rashadooz-zone.com/";

struct Post {
    int id;
    std::string date;  // YYYY-MM-DD (بعد التطبيع)
};

bool is_leap(int y) { return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0; }

int days_in_month(int y, int m) {
    static const int d[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    return (m == 2 && is_leap(y)) ? 29 : d[m - 1];
}

// 2026-12-5 -> 2026-12-05 (وبيتأكد إن التاريخ حقيقي). بيرجّع false لو غلط.
bool normalize_date(const std::string& raw, std::string& out) {
    int y = 0, m = 0, d = 0;
    char tail = 0;
    if (std::sscanf(raw.c_str(), " %d-%d-%d %c", &y, &m, &d, &tail) != 3) return false;
    if (y < 1 || y > 9999 || m < 1 || m > 12 || d < 1 || d > days_in_month(y, m)) return false;
    char buf[32];
    std::snprintf(buf, sizeof buf, "%04d-%02d-%02d", y, m, d);
    out = buf;
    return true;
}

}  // namespace

int main(int argc, char* argv[]) {
    const std::string src = argc > 1 ? argv[1] : "posts.js";
    const std::string dst = argc > 2 ? argv[2] : "sitemap.xml";

    std::ifstream in(src);
    if (!in) {
        std::cerr << "ما قدرتش أفتح الملف: " << src << "\n";
        return 1;
    }

    const std::regex id_re(R"re(\bid:\s*(\d+))re");
    const std::regex date_re(R"re(\bdate:\s*"([^"]+)")re");

    std::vector<Post> posts;
    std::string line;
    int line_no = 0;
    while (std::getline(in, line)) {
        ++line_no;
        std::smatch mid, mdate;
        if (!std::regex_search(line, mid, id_re) || !std::regex_search(line, mdate, date_re)) continue;
        Post p;
        p.id = std::stoi(mid[1].str());
        if (!normalize_date(mdate[1].str(), p.date)) {
            std::cerr << "تاريخ غير صحيح في السطر " << line_no << ": \"" << mdate[1].str() << "\"\n";
            return 1;
        }
        posts.push_back(p);
    }

    if (posts.empty()) {
        std::cerr << "ما لقيتش أخبار في " << src << "\n";
        return 1;
    }

    // الأحدث أولًا (لو التاريخ واحد، الرقم الأكبر أولًا)
    std::sort(posts.begin(), posts.end(), [](const Post& a, const Post& b) {
        return a.date != b.date ? a.date > b.date : a.id > b.id;
    });
    const std::string latest = posts.front().date;

    std::ofstream out(dst);
    if (!out) {
        std::cerr << "ما قدرتش أكتب الملف: " << dst << "\n";
        return 1;
    }

    out << "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
        << "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n"
        << "  <url>\n    <loc>" << BASE << "</loc>\n    <lastmod>" << latest
        << "</lastmod>\n    <priority>1.0</priority>\n  </url>\n";
    for (std::size_t i = 0; i < posts.size(); ++i) {
        out << "  <url>\n    <loc>" << BASE << "post.html?id=" << posts[i].id << "</loc>\n    <lastmod>"
            << posts[i].date << "</lastmod>\n    <priority>" << (i < 5 ? "0.8" : "0.6")
            << "</priority>\n  </url>\n";
    }
    out << "</urlset>\n";

    std::cout << "تم: " << posts.size() << " خبر + الصفحة الرئيسية -> " << dst << " (آخر تحديث " << latest << ")\n";
    return 0;
}
