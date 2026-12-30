``` san export=preview caption=Data使用
import san from 'san';
import Input from '@cosui/cosmic/input';
import {AppletContext, defineCatalog} from '@cosui/cosmic-dynamic-ui';
import {CATALOG} from '@cosui/cosmic-catalog';

const catalog = defineCatalog({...CATALOG.definition, $id: 'cosui.docs.data-usage.v2'});

const message = {
    version: '2.0',
    applet: {
        appletId: 'data-usage-demo',
        data: {
            user: {name: '小宇', profile: {'常住城市': '北京'}},
            form: {city: '杭州'},
            places: ['西湖', '灵隐寺', '中国美术学院'],
            settings: {showTip: true}
        },
        components: [
            {
                id: 'root',
                type: 'Flex',
                props: {
                    direction: 'column',
                    gap: 14,
                    class: 'cos-space-p-md cos-color-text',
                    style: 'line-height:1.5;overflow-wrap:anywhere'
                },
                children: ['title', 'destination', 'divider', 'summary', 'places-list']
            },
            {
                id: 'title',
                type: 'Text',
                // 普通文本和绑定混合，结果为字符串。
                props: {value: '{{user.name}}的旅行计划', style: 'font-size:18px;font-weight:600'}
            },
            {
                id: 'destination',
                type: 'Flex',
                props: {direction: 'column', gap: 6},
                children: ['current-city', 'city-input', 'tip']
            },
            {
                id: 'current-city',
                type: 'Text',
                props: {
                    value: '当前目的地：{{form.city || \'待填写\'}}',
                    class: 'cos-color-text-primary',
                    style: 'font-weight:600'
                }
            },
            {
                id: 'city-input',
                type: 'Input',
                props: {
                    // 双向绑定：输入值变化后写回 form.city。
                    value: '{= form.city =}',
                    placeholder: '输入目的地',
                    size: 'md'
                }
            },
            {
                id: 'tip',
                type: 'Text',
                props: {
                    value: '{{settings.showTip ? \'修改输入框内容，当前目的地会同步更新。\' : \'\'}}',
                    class: 'cos-color-text-minor cos-text-body-sm'
                }
            },
            {id: 'divider', type: 'Divider'},
            {
                id: 'summary',
                type: 'Text',
                props: {
                    // 根变量使用合法标识符；中文字段通过方括号访问。
                    value: '常住城市：{{user.profile[\'常住城市\']}}　首选地点：{{places[0]}}',
                    class: 'cos-color-text-minor'
                }
            },
            {
                id: 'places-list',
                type: 'Flex',
                props: {wrap: true, align: 'center', gap: 8},
                children: ['count', 'place']
            },
            {
                id: 'count',
                type: 'Text',
                props: {value: '共 {{places.length}} 个地点', style: 'font-weight:600'}
            },
            {
                id: 'place',
                type: 'Text',
                // for 声明 item 和 index；循环变量只在当前 Component 及其子树中有效。
                for: 'item, index in places',
                // 使用循环变量，并通过算术表达式将下标转换为从 1 开始的序号。
                props: {
                    value: '{{index + 1}}. {{item}}',
                    class: 'cos-color-text-primary cos-text-body-sm',
                    style: 'padding:4px 10px;border-radius:8px;background:rgba(78,110,242,.09)'
                }
            }
        ]
    }
};

export default class DataUsageDemo extends san.Component {
    static template = `
        <section>
            <div s-ref="root"></div>
            <p s-if="error" role="alert" style="color:#c62828">{{error}}</p>
        </section>
    `;

    attached() {
        this.appletContext = new AppletContext({
            catalog,
            components: {Input},
            onAppletCreated: applet => applet.setRoot(this.ref('root')),
            onError: error => this.data.set('error', error.message)
        });
        const result = this.appletContext.processMessage(message);
        if (!result.ok) {
            this.data.set('error', result.errors.map(item => item.message).join('; '));
        }
    }

    disposed() {
        this.appletContext?.dispose();
    }
}
```
