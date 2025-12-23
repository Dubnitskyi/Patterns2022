import WebPage from './WebPage.js';

class WebPageBuilder {
    constructor() {
        this.reset();
    }

    reset() {
        this.page = new WebPage();
        return this;
    }

    setTitle(title) {
        this.page.title = title || 'Без назви';
        return this;
    }

    setHeader(header) {
        this.page.header = header;
        return this;
    }

    addBodyPart(content) {
        if (content && content.trim()) {
            this.page.body.push(content.trim());
        }
        return this;
    }

    setFooter(footer) {
        this.page.footer = footer;
        return this;
    }

    addStyle(styleUrl) {
        if (styleUrl && styleUrl.trim()) {
            this.page.styles.push(styleUrl.trim());
        }
        return this;
    }

    addScript(scriptUrl) {
        if (scriptUrl && scriptUrl.trim()) {
            this.page.scripts.push(scriptUrl.trim());
        }
        return this;
    }

    build() {
        const builtPage = this.page;
        this.reset();
        return builtPage;
    }

    buildBlogPage(title, posts = []) {
        return this
            .setTitle(`${title} - Мій блог`)
            .setHeader(`<h1>Ласкаво просимо до ${title}</h1>`)
            .addBodyPart('<h2>Останні записи:</h2>')
            .addBodyPart(...posts.map((post, i) => `<article><h3>Запис ${i + 1}</h3><p>${post}</p></article>`))
            .setFooter('<p>© 2024 Мій блог. Всі права захищені.</p>')
            .addStyle('/styles/blog.css')
            .addScript('/scripts/blog.js')
            .build();
    }
}

export default WebPageBuilder;