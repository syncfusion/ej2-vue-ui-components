import { ComponentBase, gh, getProps, isExecute, vueDefineComponent, DefineVueComponent } from '@syncfusion/ej2-vue-base';
import { isNullOrUndefined, getValue } from '@syncfusion/ej2-base';

import { EmojiPicker, EmojiPickerModel } from '@syncfusion/ej2-emoji-picker';
import { ItemsDirective, ItemDirective, ItemsPlugin, ItemPlugin } from './items.directive'


export const properties: string[] = ['isLazyUpdate', 'plugins', 'cssClass', 'disabled', 'enablePersistence', 'enableRtl', 'enableSearch', 'focusOnClose', 'iconCss', 'itemTemplate', 'items', 'locale', 'popupHeight', 'popupWidth', 'relateTo', 'showButton', 'showRecent', 'beforeClose', 'beforeOpen', 'close', 'created', 'destroyed', 'open', 'search', 'select'];
export const modelProps: string[] = [];

export const testProp: any = getProps({props: properties});
export const props = testProp[0], watch = testProp[1], emitProbs: any = Object.keys(watch);
emitProbs.push('modelchanged', 'update:modelValue');
for (let props of modelProps) { emitProbs.push('update:'+props) }


export let EmojiPickerComponent: DefineVueComponent<EmojiPickerModel> =  vueDefineComponent({
    name: 'EmojiPickerComponent',
    mixins: [ComponentBase],
    props: props,
    watch: watch,
    emits: emitProbs,
    provide() { return { custom: this.custom } },
    data() {
        return {
            ej2Instances: new EmojiPicker({}) as any,
            propKeys: properties as string[],
            models: modelProps as string[],
            hasChildDirective: true as boolean,
            hasInjectedModules: false as boolean,
            tagMapper: {"e-items":"e-item"} as { [key: string]: Object },
            tagNameMapper: {} as Object,
            isVue3: !isExecute as boolean,
            templateCollection: {} as any,
        }
    },
    created() {

        this.bindProperties();
        this.ej2Instances._setProperties = this.ej2Instances.setProperties;
        this.ej2Instances.setProperties = this.setProperties;
        this.ej2Instances.clearTemplate = this.clearTemplate;
        this.updated = this.updated;
    },
    render(createElement: any) {
        let h: any = !isExecute ? gh : createElement;
        let slots: any = null;
        if(!isNullOrUndefined((this as any).$slots.default)) {
            slots = !isExecute ? (this as any).$slots.default() : (this as any).$slots.default;
        }
        return h('div', slots);
    },
    methods: {
        clearTemplate(templateNames?: string[]): any {
            if (!templateNames){ templateNames = Object.keys(this.templateCollection || {}) }
            if (templateNames.length &&  this.templateCollection) {
                for (let tempName of templateNames){
                    let elementCollection: any = this.templateCollection[tempName];
                    if(elementCollection && elementCollection.length) {
                        for(let ele of elementCollection) {
                            this.destroyPortals(ele);
                        }
                        delete this.templateCollection[tempName];
                    }
                }
            }
        },
        setProperties(prop: any, muteOnChange: boolean): void {
            if(this.isVue3) { this.models = !this.models ? this.ej2Instances.referModels : this.models }
            if (this.ej2Instances && this.ej2Instances._setProperties) {
                this.ej2Instances._setProperties(prop, muteOnChange);
            }
            if (prop && this.models && this.models.length) {
                Object.keys(prop).map((key: string): void => {
                    this.models.map((model: string): void => {
                        if ((key === model) && !(/datasource/i.test(key))) {
                            if (this.isVue3) {
                                this.ej2Instances.vueInstance.$emit('update:' + key, prop[key]);
                            } else {
                                (this as any).$emit('update:' + key, prop[key]);
                                (this as any).$emit('modelchanged', prop[key]);
                            }
                        }
                    });
                });
            }
        },
        custom(): void {
            this.updated();
        },
        destroy(): void {
            return this.ej2Instances.destroy();
        },
        focusIn(): void {
            return this.ej2Instances.focusIn();
        },
        hide(): void {
            return this.ej2Instances.hide();
        },
        isOpen(): boolean {
            return this.ej2Instances.isOpen();
        },
        recordRecent(item: Object): void {
            return this.ej2Instances.recordRecent(item);
        },
        show(): void {
            return this.ej2Instances.show();
        },
        toggle(): void {
            return this.ej2Instances.toggle();
        },
    }
});

export type EmojiPickerComponent = typeof ComponentBase & {
    ej2Instances: EmojiPicker;
    isVue3: boolean;
    isLazyUpdate: Boolean;
    plugins: any[];
    propKeys: string[];
    models: string[];
    hasChildDirective: boolean;
    tagMapper: {
        [key: string]: Object;
    };
    tagNameMapper: Object;
    setProperties(prop: any, muteOnChange: boolean): void;
    trigger(eventName: string, eventProp: {
        [key: string]: Object;
    }, successHandler?: Function): void;
    destroy(): void;
    focusIn(): void;
    hide(): void;
    isOpen(): boolean;
    recordRecent(item: Object): void;
    show(): void;
    toggle(): void
};

export const EmojiPickerPlugin = {
    name: 'ejs-emojipicker',
    install(Vue: any) {
        Vue.component(EmojiPickerPlugin.name, EmojiPickerComponent);
        Vue.component(ItemPlugin.name, ItemDirective);
        Vue.component(ItemsPlugin.name, ItemsDirective);

    }
}