/*
 * Copyright (c) Baidu, Inc. All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
/* eslint-env jest */

const san = require('san');
const UIJSON = require('@cosui/cosmic-dynamic-ui').default;

const Probe = san.defineComponent({
    template: '<p class="binding-probe">{{dataTest}}|{{datatest}}|{{fooBar}}|{{foobar}}</p>',
    initData() {
        return {dataTest: 'default', datatest: 'default', fooBar: 'default', foobar: 'default'};
    }
});

const mounted = [];

function mount(propsList) {
    const App = UIJSON.compile({
        ui: {
            type: 'block',
            children: propsList.map(props => ({type: 'prop-probe', props: {...props}}))
        },
        components: {'prop-probe': Probe}
    });
    const host = document.createElement('div');
    document.body.appendChild(host);
    const app = new App();
    app.attach(host);
    mounted.push({app, host});
    return {app, host, probes: propsList.map((_, index) => app.ref(`prop-probe-${index + 2}`))};
}

afterEach(() => {
    mounted.splice(0).forEach(({app, host}) => {
        app.dispose();
        host.remove();
    });
});

describe('V1 public compiler property bindings', () => {
    test.each([
        ['data attributes', {'data-test': 'first', datatest: 'second'}, {dataTest: 'first', datatest: 'second'}],
        ['custom property names', {'foo-bar': 'first', foobar: 'second'}, {fooBar: 'first', foobar: 'second'}],
        ['zero numeric value', {'data-test': 0, datatest: 7}, {dataTest: 0, datatest: 7}],
        ['false boolean value', {'data-test': false, datatest: true}, {dataTest: false, datatest: true}]
    ])('keeps distinct %s', (_, props, expected) => {
        const {probes} = mount([props]);
        Object.entries(expected).forEach(([name, value]) => {
            expect(probes[0].data.get(name)).toEqual(value);
        });
    });

    test('keeps a single hyphenated property', () => {
        const {probes} = mount([{'data-test': 'single'}]);
        expect(probes[0].data.get('dataTest')).toBe('single');
        expect(probes[0].data.get('datatest')).toBe('default');
    });

    test('keeps a single plain property', () => {
        const {probes} = mount([{datatest: 'single'}]);
        expect(probes[0].data.get('datatest')).toBe('single');
        expect(probes[0].data.get('dataTest')).toBe('default');
    });

    test('keeps distinct camel-case and lowercase properties', () => {
        const {probes} = mount([{dataTest: 'first', datatest: 'second'}]);
        expect(probes[0].data.get('dataTest')).toBe('first');
        expect(probes[0].data.get('datatest')).toBe('second');
    });

    test('keeps property bindings separate across component nodes', () => {
        const {probes} = mount([{'data-test': 'first'}, {datatest: 'second'}]);
        expect(probes[0].data.get('dataTest')).toBe('first');
        expect(probes[1].data.get('datatest')).toBe('second');
    });

    test('keeps direct interpolation bindings', async () => {
        const {app, probes} = mount([{'data-test': '{{left}}', datatest: '{{right}}'}]);
        app.appendData({left: 'first', right: 'second'});
        await new Promise(resolve => san.nextTick(resolve));
        expect(probes[0].data.get('dataTest')).toBe('first');
        expect(probes[0].data.get('datatest')).toBe('second');
    });
});
