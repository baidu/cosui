``` san export=preview caption=更新行程节点
import san from 'san';
import Button from '@cosui/cosmic/button';
import {AppletContext} from '@cosui/cosmic-dynamic-ui';
import {CATALOG} from '@cosui/cosmic-catalog';

const root = {id: 'root', type: 'Flex', props: {direction: 'column', gap: 8}, children: ['title']};
const withStop = {...root, children: ['title', 'stop']};
const steps = [
    {name: '新增景点', updates: [
        {id: 'stop', type: 'Text', props: {value: '上午 · 苏州博物馆', size: 'lg'}},
        withStop
    ]},
    {name: '替换景点', updates: [
        {id: 'stop', type: 'Text', props: {value: '上午 · 拙政园'}}
    ]},
    {name: '解除引用', updates: [root]},
    {name: '切换城市和景点', updates: [
        {path: '/city', value: '杭州'},
        {id: 'stop', type: 'Text', props: {value: '上午 · 西湖'}},
        withStop
    ]}
];

export default class TripDemo extends san.Component {
    static components = {'cos-button': Button};
    static template = `
        <section class="trip-demo">
            <div s-ref="view" class="cos-space-mb-md"></div>
            <div style="display:flex;gap:8px">
                <cos-button size="sm" appearance="primary" disabled="{{!nextName}}" on-click="next">
                    {{nextName || '已完成'}}
                </cos-button>
                <cos-button size="sm" appearance="secondary" on-click="reset">重置</cos-button>
            </div>
            <p s-if="error" role="alert">{{error}}</p>
            <p class="cos-space-mt-md">当前消息</p>
            <pre style="white-space:pre-wrap;overflow-wrap:anywhere">{{message}}</pre>
        </section>
    `;

    attached() {
        this.reset();
    }

    reset() {
        this.appletContext?.dispose();
        this.appletContext = new AppletContext({
            catalog: CATALOG,
            components: {},
            onAppletCreated: applet => applet.setRoot(this.ref('view')),
            onError: error => this.data.set('error', error.message)
        });
        this.data.set('nextName', '');
        this.send({version: '2.0', applet: {
            data: {city: '苏州'},
            components: [root, {id: 'title', type: 'Text', props: {value: '{{city}}一日游'}}]
        }}, 0);
    }

    next() {
        const step = steps[this.index];
        if (step) {
            this.send({version: '2.0', updates: step.updates}, this.index + 1);
        }
    }

    send(message, nextIndex) {
        this.data.set('error', '');
        this.data.set('message', JSON.stringify(message, null, 2));
        const result = this.appletContext.processMessage(message);
        if (result.ok) {
            this.index = nextIndex;
            this.data.set('nextName', steps[nextIndex]?.name || '');
        }
        else {
            this.data.set('error', result.errors.map(item => item.message).join('; '));
        }
    }

    disposed() {
        this.appletContext?.dispose();
    }
}
```
