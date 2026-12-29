import { ComponentBase, gh, getProps, isExecute, vueDefineComponent, DefineVueComponent } from '@syncfusion/ej2-vue-base';
import { isNullOrUndefined, getValue } from '@syncfusion/ej2-base';
import { isUndefined } from '@syncfusion/ej2-base';

import { RichTextEditorUI, RichTextEditorUIModel } from '@syncfusion/ej2-richtexteditor-ui';


export const properties: string[] = ['isLazyUpdate', 'plugins', 'aiAssistSettings', 'allowedCssProperties', 'audioSettings', 'backgroundColor', 'clearFormatSettings', 'codeBlockSettings', 'collaborationSettings', 'commentSettings', 'counterSettings', 'cssClass', 'dialogSettings', 'emojiSettings', 'enableFormSupport', 'enablePersistence', 'enableRtl', 'enabled', 'extensions', 'fontColor', 'fontFamily', 'fontSize', 'format', 'formatPainterSettings', 'fullScreenMode', 'height', 'htmlAttributes', 'imageSettings', 'importExportSettings', 'interactionSettings', 'keyBindings', 'lineHeight', 'linkSettings', 'listSettings', 'locale', 'mentionSettings', 'pasteCleanupSettings', 'placeholder', 'quickToolbarSettings', 'readOnly', 'resizeSettings', 'saveInterval', 'sidebarSettings', 'slashCommandSettings', 'tableSettings', 'toolbarSettings', 'trackChangesSettings', 'undoRedoSteps', 'undoRedoTimer', 'value', 'valueFormat', 'versionHistorySettings', 'videoSettings', 'width', 'afterPasteCleanup', 'aiResponseError', 'beforeAIPromptSend', 'beforeCommandExecute', 'beforeDialogClose', 'beforeDialogOpen', 'beforeFileDrop', 'beforeFileUpload', 'beforeKeyAction', 'beforePasteCleanup', 'beforeSidebarClose', 'beforeSidebarOpen', 'blur', 'change', 'commandExecuted', 'created', 'destroyed', 'documentExporting', 'fileRemoving', 'fileSelected', 'fileUploadFailed', 'fileUploadSuccess', 'fileUploading', 'focus', 'formatPainted', 'formatPainterStateChange', 'resizeStart', 'resizeStop', 'resizing', 'selectionChanged', 'wordImporting'];
export const modelProps: string[] = ['value'];

export const testProp: any = getProps({props: properties});
export const props = testProp[0], watch = testProp[1], emitProbs: any = Object.keys(watch);
emitProbs.push('modelchanged', 'update:modelValue');
for (let props of modelProps) { emitProbs.push('update:'+props) }

/**
 * `ejs-richtexteditor-ui` represents the Vue Rich Text Editor UI component.
 * ```ts
 * <ejs-richtexteditor-ui></ejs-richtexteditor-ui>
 * ```
 */
export let RichTextEditorUIComponent: DefineVueComponent<RichTextEditorUIModel> =  vueDefineComponent({
    name: 'RichTextEditorUIComponent',
    mixins: [ComponentBase],
    props: props,
    watch: watch,
    emits: emitProbs,
    model: { event: 'modelchanged' },
    provide() { return { custom: this.custom } },
    data() {
        return {
            ej2Instances: new RichTextEditorUI({}) as any,
            propKeys: properties as string[],
            models: modelProps as string[],
            hasChildDirective: false as boolean,
            hasInjectedModules: false as boolean,
            tagMapper: {} as { [key: string]: Object },
            tagNameMapper: {} as Object,
            isVue3: !isExecute as boolean,
            templateCollection: {} as any,
        }
    },
    created() {
        this.ej2Instances._trigger = this.ej2Instances.trigger;
        this.ej2Instances.trigger = this.trigger;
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
        trigger(eventName: string, eventProp: {[key:string]:Object}, successHandler?: Function): void {
            if(!isExecute) { this.models = !this.models ? this.ej2Instances.referModels : this.models }
            if ((eventName === 'change' || eventName === 'input') && this.models && (this.models.length !== 0)) {
                let key: string[] = this.models.toString().match(/checked|value|dataModel/) || [];
                let propKey: string = key[0];
                if (eventProp && key && !isUndefined(eventProp[propKey])) {
                    if (!isExecute) {
                        this.ej2Instances.vueInstance.$emit('update:' + propKey, eventProp[propKey]);
                        this.ej2Instances.vueInstance.$emit('modelchanged', eventProp[propKey]);
                        this.ej2Instances.vueInstance.$emit('update:modelValue', eventProp[propKey]);
                    } else {
                        if (eventName === 'change' || ((this as any).$props && !(this as any).$props.isLazyUpdate)) {
                            (this as any).$emit('update:'+ propKey, eventProp[propKey]);
                            (this as any).$emit('modelchanged', eventProp[propKey]);
                        }
                    }
                }
            } else if ((eventName === 'actionBegin' && eventProp.requestType === 'dateNavigate') && this.models && (this.models.length !== 0)) {
                let key: string[] = this.models.toString().match(/currentView|selectedDate/) || [];
                let propKey: string = key[0];
                if (eventProp && key && !isUndefined(eventProp[propKey])) {
                    if (!isExecute) {
                        this.ej2Instances.vueInstance.$emit('update:' + propKey, eventProp[propKey]);
                        this.ej2Instances.vueInstance.$emit('modelchanged', eventProp[propKey]);
                    } else {
                        (this as any).$emit('update:'+ propKey, eventProp[propKey]);
                        (this as any).$emit('modelchanged', eventProp[propKey]);
                    }
                }
            }
            if ((this.ej2Instances && this.ej2Instances._trigger)) {
                this.ej2Instances._trigger(eventName, eventProp, successHandler); 
            }
        },

        custom(): void {
            this.updated();
        },
        beginInternalFocusTransition(): void {
            return this.ej2Instances.beginInternalFocusTransition();
        },
        closeDialog(type: Object): void {
            return this.ej2Instances.closeDialog(type);
        },
        commands(): Object {
            return this.ej2Instances.commands();
        },
        destroy(): void {
            return this.ej2Instances.destroy();
        },
        endInternalFocusTransition(): void {
            return this.ej2Instances.endInternalFocusTransition();
        },
        executeAIPrompt(prompt: string, context?: Object): void {
            return this.ej2Instances.executeAIPrompt(prompt, context);
        },
        focusIn(): void {
            return this.ej2Instances.focusIn();
        },
        focusOut(): void {
            return this.ej2Instances.focusOut();
        },
        getDocument(): Object | null {
            return this.ej2Instances.getDocument();
        },
        getHtml(): string {
            return this.ej2Instances.getHtml();
        },
        getMarkdown(): string {
            return this.ej2Instances.getMarkdown();
        },
        getSelection(): string {
            return this.ej2Instances.getSelection();
        },
        getText(): string {
            return this.ej2Instances.getText();
        },
        reset(): void {
            return this.ej2Instances.reset();
        },
        save(): void {
            return this.ej2Instances.save();
        },
        selectRange(range: Object): void {
            return this.ej2Instances.selectRange(range);
        },
        updateToolbarItems(updates: Object[]): void {
            return this.ej2Instances.updateToolbarItems(updates);
        },
    }
});

export type RichTextEditorUIComponent = typeof ComponentBase & {
    ej2Instances: RichTextEditorUI;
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
    beginInternalFocusTransition(): void;
    closeDialog(type: Object): void;
    commands(): Object;
    destroy(): void;
    endInternalFocusTransition(): void;
    executeAIPrompt(prompt: string, context?: Object): void;
    focusIn(): void;
    focusOut(): void;
    getDocument(): Object | null;
    getHtml(): string;
    getMarkdown(): string;
    getSelection(): string;
    getText(): string;
    reset(): void;
    save(): void;
    selectRange(range: Object): void;
    updateToolbarItems(updates: Object[]): void
};

export const RichTextEditorUIPlugin = {
    name: 'ejs-richtexteditor-ui',
    install(Vue: any) {
        Vue.component(RichTextEditorUIPlugin.name, RichTextEditorUIComponent);

    }
}