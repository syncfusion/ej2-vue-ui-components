import { gh, isExecute, vueDefineComponent, DefineVueDirective } from '@syncfusion/ej2-vue-base';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
import { AxisBreakSettingsModel } from '@syncfusion/ej2-charts';

export let BreaksDirective =  vueDefineComponent({
    inject: { custom: { default: null } },
    render(createElement: any): void {
        if (!isExecute) {
            let h: any = !isExecute ? gh : createElement;
            let slots: any = null;
            if(!isNullOrUndefined((this as any).$slots.default)) {
                slots = !isExecute ? (this as any).$slots.default() : (this as any).$slots.default;
            }
            return h('div', { class: 'e-directive' }, slots);
        }
        return;
    },
    updated(): void {
        if (!isExecute && this.custom) { this.custom() }
    },
    methods: {
        getTag(): string {
            return 'e-breaks';
        }
    }
});
export const BreaksPlugin = {
    name: 'e-breaks',
    install(Vue: any) {
        Vue.component(BreaksPlugin.name, BreaksDirective);
    }
}


export let BreakDirective: DefineVueDirective<AxisBreakSettingsModel> =  vueDefineComponent({
    render(): void {
        return;
    },
    methods: {
        getTag(): string {
            return 'e-break';
        }
    }
});
export const BreakPlugin = {
    name: 'e-break',
    install(Vue: any) {
        Vue.component(BreakPlugin.name, BreakDirective);
    }
}