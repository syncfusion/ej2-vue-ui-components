import { ComponentBase, gh, getProps, isExecute, vueDefineComponent, DefineVueComponent } from '@syncfusion/ej2-vue-base';
import { isNullOrUndefined, getValue } from '@syncfusion/ej2-base';

import { WorkflowDesigner, WorkflowDesignerModel } from '@syncfusion/ej2-workflow-designer';


export const properties: string[] = ['isLazyUpdate', 'plugins', 'aiAssistSettings', 'canvasSettings', 'canvasToolbarSettings', 'enablePersistence', 'enableRtl', 'executionLogSettings', 'executionSettings', 'getConnectionDefaults', 'getStepDefaults', 'height', 'locale', 'propertyPanelSettings', 'stepPaletteSettings', 'stepTemplate', 'toolbarSettings', 'width', 'aiAssistCompleted', 'aiAssistFailed', 'beforeConnect', 'beforeItemRemove', 'beforeRequestSend', 'beforeStepExecute', 'created', 'credentialRequested', 'customStepRequested', 'executionCompleted', 'executionStarted', 'executionStepCompleted', 'executionStepFailed', 'executionStepStarted', 'notificationRequested', 'selectionChanged', 'workflowChanged'];
export const modelProps: string[] = [];

export const testProp: any = getProps({props: properties});
export const props = testProp[0], watch = testProp[1], emitProbs: any = Object.keys(watch);
emitProbs.push('modelchanged', 'update:modelValue');
for (let props of modelProps) { emitProbs.push('update:'+props) }

/**
 * `ejs-workflow-designer` represents the VueJS Workflow Designer Component.
 * ```html
 * <ejs-workflow-designer></ejs-workflow-designer>
 * ```
 */
export let WorkflowDesignerComponent: DefineVueComponent<WorkflowDesignerModel> =  vueDefineComponent({
    name: 'WorkflowDesignerComponent',
    mixins: [ComponentBase],
    props: props,
    watch: watch,
    emits: emitProbs,
    provide() { return { custom: this.custom } },
    data() {
        return {
            ej2Instances: new WorkflowDesigner({}) as any,
            propKeys: properties as string[],
            models: modelProps as string[],
            hasChildDirective: true as boolean,
            hasInjectedModules: false as boolean,
            tagMapper: {} as { [key: string]: Object },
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
        addWorkflowItem(item: Object | Object | Object): boolean {
            return this.ej2Instances.addWorkflowItem(item);
        },
        destroy(): void {
            return this.ej2Instances.destroy();
        },
        loadWorkflow(fileOrJson: Object | string | Object): Object {
            return this.ej2Instances.loadWorkflow(fileOrJson);
        },
        refreshStepTemplate(stepId?: string): void {
            return this.ej2Instances.refreshStepTemplate(stepId);
        },
        removeWorkflowItem(id: string): boolean {
            return this.ej2Instances.removeWorkflowItem(id);
        },
        runWorkflow(context?: Object, selectedTriggerId?: string): Object {
            return this.ej2Instances.runWorkflow(context, selectedTriggerId);
        },
        saveWorkflow(): string {
            return this.ej2Instances.saveWorkflow();
        },
        stopWorkflow(): void {
            return this.ej2Instances.stopWorkflow();
        },
        toggleStepPalette(show?: boolean): void {
            return this.ej2Instances.toggleStepPalette(show);
        },
        triggerWebhook(message: Object): Object {
            return this.ej2Instances.triggerWebhook(message);
        },
        updateWorkflowItem(id: string, changes: Object | Object | Object, silent?: boolean): boolean {
            return this.ej2Instances.updateWorkflowItem(id, changes, silent);
        },
        validateWorkflow(): Object {
            return this.ej2Instances.validateWorkflow();
        },
    }
});

export type WorkflowDesignerComponent = typeof ComponentBase & {
    ej2Instances: WorkflowDesigner;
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
    addWorkflowItem(item: Object | Object | Object): boolean;
    destroy(): void;
    loadWorkflow(fileOrJson: Object | string | Object): Object;
    refreshStepTemplate(stepId?: string): void;
    removeWorkflowItem(id: string): boolean;
    runWorkflow(context?: Object, selectedTriggerId?: string): Object;
    saveWorkflow(): string;
    stopWorkflow(): void;
    toggleStepPalette(show?: boolean): void;
    triggerWebhook(message: Object): Object;
    updateWorkflowItem(id: string, changes: Object | Object | Object, silent?: boolean): boolean;
    validateWorkflow(): Object
};

export const WorkflowDesignerPlugin = {
    name: 'ejs-workflowdesigner',
    install(Vue: any) {
        Vue.component(WorkflowDesignerPlugin.name, WorkflowDesignerComponent);

    }
}