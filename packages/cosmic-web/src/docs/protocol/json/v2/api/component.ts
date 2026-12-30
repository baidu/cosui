import {Component} from 'san';
import Readme from './component/readme.md';
import Preview from './component/preview';

export default class V2Component extends Component {
    static template = `
        <div>
            <doc-readme />
            <doc-preview />
        </div>
    `;

    static components = {
        'doc-readme': Readme,
        'doc-preview': Preview
    };
}