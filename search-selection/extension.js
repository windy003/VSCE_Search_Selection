const vscode = require('vscode');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  const disposable = vscode.commands.registerCommand(
    'searchSelection.findInFiles',
    async () => {
      const editor = vscode.window.activeTextEditor;
      let query = '';

      if (editor && !editor.selection.isEmpty) {
        // 有选中文本：直接用选中的内容
        query = editor.document.getText(editor.selection);
      } else {
        // 没有选中文本：用剪贴板内容
        query = await vscode.env.clipboard.readText();
      }

      // 调用内置的「在文件中查找」命令，并把关键字填进去、自动执行搜索
      await vscode.commands.executeCommand('workbench.action.findInFiles', {
        query: query,
        triggerSearch: true,
        // 选中内容当作普通文本搜索（不是正则），避免特殊字符干扰
        isRegex: false,
        isCaseSensitive: false,
        matchWholeWord: false,
      });
    }
  );

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
};
