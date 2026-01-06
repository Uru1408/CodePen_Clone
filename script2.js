document.addEventListener('DOMContentLoaded', () => {
    const htmlEditor = document.getElementById('html-editor');
    const cssEditor = document.getElementById('css-editor');
    const jsEditor = document.getElementById('js-editor');
    const previewFrame = document.getElementById('preview-frame');

    // Set default content
    htmlEditor.value = '<!DOCTYPE html>\n<html>\n<head>\n  <title>Preview</title>\n</head>\n<body>\n  <h1>Hello World!</h1>\n</body>\n</html>';
    cssEditor.value = 'body {\n  font-family: Arial, sans-serif;\n  margin: 20px;\n}';
    jsEditor.value = '// Your JavaScript code here\nconsole.log("Hello from the editor!");';

    // Function to update preview
    function updatePreview() {
        const html = htmlEditor.value;
        const css = cssEditor.value;
        const js = jsEditor.value;

        const previewContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>${css}</style>
            </head>
            <body>
                ${html}
                <script>${js}</script>
            </body>
            </html>
        `;

        const previewDocument = previewFrame.contentDocument || previewFrame.contentWindow.document;
        previewDocument.open();
        previewDocument.write(previewContent);
        previewDocument.close();
    }

    // Add event listeners for live preview
    htmlEditor.addEventListener('input', updatePreview);
    cssEditor.addEventListener('input', updatePreview);
    jsEditor.addEventListener('input', updatePreview);

    // Initial preview update
    updatePreview();
}); 