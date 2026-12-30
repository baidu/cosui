# Component 组件

Component 描述界面中的一个节点。创建 Applet 时，在 applet.components 中定义节点；创建后，通过 updates 新增或替换节点。

## Component 定义

同一 Applet 内的节点以 id 区分，根节点的 id 为 root。type 指定 Catalog 中声明的 Component，props 设置属性，children 按渲染顺序引用子节点。完整字段见[协议说明](/protocol/json/v2/protocol)中的 ComponentNode。

以下消息可在[在线体验](/protocol/json/v2/online)中依次执行。先创建一份行程，再逐条追加更新消息。

<pre><code>{
    "version": "2.0",
    "applet": {
        "data": {"city": "苏州"},
        "components": [
            {"id": "root", "type": "Flex", "props": {"direction": "column", "gap": 8}, "children": ["title"]},
            {"id": "title", "type": "Text", "props": {"value": "&#123;&#123;city&#125;&#125;一日游"}}
        ]
    }
}</code></pre>

## Component 更新

### 新增节点

使用新的 id 新增节点。只有连接到 root 的节点才会显示。下例新增景点 stop，并替换 root，将景点放在标题下方。

```json
{
    "version": "2.0",
    "updates": [
        {"id": "stop", "type": "Text", "props": {"value": "上午 · 苏州博物馆", "size": "lg"}},
        {"id": "root", "type": "Flex", "props": {"direction": "column", "gap": 8}, "children": ["title", "stop"]}
    ]
}
```

### 替换节点

使用已有 id 会整体替换节点，不合并原有字段。需要保留的 props、children 和 events 必须重新提供。下例将景点改为拙政园，未指定 size，文字恢复默认字号。

```json
{
    "version": "2.0",
    "updates": [
        {"id": "stop", "type": "Text", "props": {"value": "上午 · 拙政园"}}
    ]
}
```

### 更新子节点

替换父节点的 children 可调整展示顺序或解除引用。下例只保留标题，stop 不再显示，但定义仍在，再次引用即可显示。详见 [Children 子节点](/protocol/json/v2/api/children)。

```json
{
    "version": "2.0",
    "updates": [
        {"id": "root", "type": "Flex", "props": {"direction": "column", "gap": 8}, "children": ["title"]}
    ]
}
```

## Component 与 Data 更新

修改节点类型、属性或布局时，按 id 替换节点。仅修改绑定值时，按 path 更新 [Data 数据](/protocol/json/v2/api/data)，无需重新下发节点。

两种更新可以放在同一个 updates 数组中。下例将城市切换为杭州，并重新展示景点。标题绑定了 city，会自动变为「杭州一日游」。

```json
{
    "version": "2.0",
    "updates": [
        {"path": "/city", "value": "杭州"},
        {"id": "stop", "type": "Text", "props": {"value": "上午 · 西湖"}},
        {"id": "root", "type": "Flex", "props": {"direction": "column", "gap": 8}, "children": ["title", "stop"]}
    ]
}
```

## 示例效果
