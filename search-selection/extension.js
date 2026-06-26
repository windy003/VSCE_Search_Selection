const vscode = require('vscode');

/**
 * 用给定关键字打开「在文件中查找」并执行搜索
 * @param {string} query
 */
async function runSearch(query) {
  await vscode.commands.executeCommand('workbench.action.findInFiles', {
    query: query,
    triggerSearch: true,
    // 选中内容当作普通文本搜索（不是正则），避免特殊字符干扰
    isRegex: false,
    isCaseSensitive: false,
    matchWholeWord: false,
  });
}

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  // 编辑器场景：有选中用选中，没选中退回剪贴板
  const findInFiles = vscode.commands.registerCommand(
    'searchSelection.findInFiles',
    async () => {
      const editor = vscode.window.activeTextEditor;
      let query = '';

      if (editor && !editor.selection.isEmpty) {
        query = editor.document.getText(editor.selection);
      } else {
        query = await vscode.env.clipboard.readText();
      }

      await runSearch(query);
    }
  );

  // chat 面板 / 其他 webview 场景：扩展读不到 webview 里的选中，
  // 只能读系统剪贴板。用法：选中 → Ctrl+C → 触发本命令。
  const findFromClipboard = vscode.commands.registerCommand(
    'searchSelection.findFromClipboard',
    async () => {
      const query = await vscode.env.clipboard.readText();
      await runSearch(query);
    }
  );

  context.subscriptions.push(findInFiles, findFromClipboard);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
};
