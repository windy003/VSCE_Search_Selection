# Search Selection in Files

在编辑器里选中一段文本,按 `Ctrl+Shift+F`,自动把选中内容填入全局搜索框并执行搜索。

恢复了 Cursor/VSCode 旧版本「选中内容 → Ctrl+Shift+F 直接搜」的行为。

## 用源码跑(开发模式)

1. 用 Cursor 打开 `search-selection` 这个文件夹。
2. 按 `F5`(或菜单 Run → Start Debugging),会弹出一个新的「扩展开发宿主」窗口。
3. 在新窗口里打开任意项目,选中一段文本,按 `Ctrl+Shift+F` 即可。

> 没有选中文本时,`Ctrl+Shift+F` 仍然是默认行为(直接打开搜索面板)。

## 长期安装(不用每次 F5)

把整个 `search-selection` 文件夹复制到扩展目录,然后重启 Cursor:

- Windows: `%USERPROFILE%\.cursor\extensions\`
  (即 `C:\Users\<你的用户名>\.cursor\extensions\`)

复制后重启 Cursor,插件会一直生效,无需打开源码窗口。

## 工作原理

调用内置命令 `workbench.action.findInFiles`,传入 `query`(选中文本)和 `triggerSearch: true`,
让搜索框自动填入关键字并立即搜索。
