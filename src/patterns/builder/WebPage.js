class WebPage {
    constructor() {
        this.title = 'Без назви';
        this.header = '';
        this.body = [];
        this.footer = '';
        this.styles = [];
        this.scripts = [];
        this.createdAt = new Date();
    }

    show() {
        return {
            title: this.title,
            header: this.header,
            body: this.body,
            footer: this.footer,
            styles: this.styles,
            scripts: this.scripts,
            createdAt: this.createdAt.toLocaleString(),
            totalParts: this.body.length
        };
    }

    getHTML() {
        let html = `<html>\n<head>\n  <title>${this.title}</title>\n`;

        this.styles.forEach(style => {
            html += `  <link rel="stylesheet" href="${style}">\n`;
        });

        html += `</head>\n<body>\n`;
        html += `  <header>${this.header}</header>\n`;
        html += `  <main>\n`;

        this.body.forEach((part, index) => {
            html += `    <section>${part}</section>\n`;
        });

        html += `  </main>\n`;
        html += `  <footer>${this.footer}</footer>\n`;

        this.scripts.forEach(script => {
            html += `  <script src="${script}"></script>\n`;
        });

        html += `</body>\n</html>`;
        return html;
    }
}

export default WebPage;