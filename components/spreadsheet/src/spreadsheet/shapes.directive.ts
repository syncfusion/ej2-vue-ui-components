import { gh, isExecute, vueDefineComponent, DefineVueDirective } from '@syncfusion/ej2-vue-base';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
import { ShapeModel } from '@syncfusion/ej2-spreadsheet';

export let ShapesDirective =  vueDefineComponent({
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
            return 'e-shapes';
        }
    }
});
export const ShapesPlugin = {
    name: 'e-shapes',
    install(Vue: any) {
        Vue.component(ShapesPlugin.name, ShapesDirective);
    }
}

/**
 * `e-shape` directive represent a shape of the VueJS Spreadsheet.
 * It must be contained in a `e-sheet` directive.
 * ```html
 * <ejs-spreadsheet>
 *   <e-sheets>
 *    <e-sheet>
 *    <e-shapes>
 *    <e-shape></e-shape>
 *    </e-shapes>
 *    </e-sheet>
 *   </e-sheets>
 * </ejs-spreadsheet>
 * ```
 */
export let ShapeDirective: DefineVueDirective<ShapeModel> =  vueDefineComponent({
    render(): void {
        return;
    },
    methods: {
        getTag(): string {
            return 'e-shape';
        }
    }
});
export const ShapePlugin = {
    name: 'e-shape',
    install(Vue: any) {
        Vue.component(ShapePlugin.name, ShapeDirective);
    }
}