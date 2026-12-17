import { ComponentBase, gh, getProps, isExecute, vueDefineComponent, DefineVueComponent } from '@syncfusion/ej2-vue-base';
import { isNullOrUndefined, getValue } from '@syncfusion/ej2-base';
import { isUndefined } from '@syncfusion/ej2-base';

import { AIAssistView, AIAssistViewModel } from '@syncfusion/ej2-interactive-chat';
import { ViewsDirective, ViewDirective, ViewsPlugin, ViewPlugin } from './views.directive'


export const properties: string[] = ['isLazyUpdate', 'plugins', 'activeConversationId', 'activeView', 'agentModeSettings', 'agents', 'allowConversationBranching', 'allowConversationExport', 'allowCustomConnectors', 'allowMessageQueue', 'allowTemporaryChat', 'allowToolArgumentEditing', 'askUser', 'assistantIcon', 'assistantName', 'attachmentSettings', 'autoHideMessageToolbar', 'bannerTemplate', 'budgetSettings', 'clientActions', 'colorScheme', 'composerTools', 'confirmExternalLinks', 'connectivityCheck', 'connectors', 'contextWindowSettings', 'conversationHistory', 'conversationStorage', 'cssClass', 'disclaimerContent', 'enableAttachments', 'enableFeedback', 'enablePermissionMode', 'enablePersistence', 'enableRtl', 'enableScrollToBottom', 'enableStreaming', 'enableSystemNotifications', 'followUpSuggestions', 'footerTemplate', 'footerToolbarSettings', 'generativeUi', 'getAuthToken', 'height', 'imageGeneration', 'instructions', 'layout', 'libraryLoaders', 'locale', 'maxTokens', 'maxToolRounds', 'mcpServers', 'models', 'notifyOnBackgroundCompletion', 'persistenceAdapter', 'planning', 'prompt', 'promptIconCss', 'promptItemTemplate', 'promptMaxLength', 'promptPlaceholder', 'promptSuggestionItemTemplate', 'promptSuggestions', 'promptSuggestionsHeader', 'promptToolbarSettings', 'prompts', 'provider', 'providers', 'reasoning', 'reasoningEffort', 'redactSensitiveData', 'responseAnimationTemplate', 'responseItemTemplate', 'responseToolbarSettings', 'selectedModel', 'serverUrl', 'showCheckpoints', 'showCitations', 'showClearButton', 'showConversationHistory', 'showDisclaimer', 'showFollowUpSuggestions', 'showHeader', 'showPlanProgress', 'showReasoning', 'showResponseAvatar', 'showResponseMetrics', 'showToolCalls', 'skills', 'speechToTextSettings', 'steering', 'subAgents', 'temperature', 'textToSpeechSettings', 'toolResultTemplates', 'toolbarSettings', 'tools', 'topK', 'trustedLinkDomains', 'uiTemplates', 'user', 'views', 'voiceSettings', 'webSearch', 'width', 'agentActivity', 'agentModeChange', 'assistEvent', 'attachmentRemoved', 'attachmentRemoving', 'attachmentUploadFailure', 'attachmentUploadSuccess', 'beforeAttachmentUpload', 'budgetExceeded', 'checkpointRestore', 'conversationChanged', 'conversationForked', 'conversationSave', 'conversationsCleared', 'created', 'customConnectorAdd', 'diffDecision', 'mentionSelect', 'messageQueued', 'messageSend', 'modelChange', 'planChanged', 'promptChanged', 'promptRequest', 'questionAnswered', 'responseComplete', 'responseError', 'responseFeedback', 'responseStart', 'steerRequest', 'stopRespondingClick', 'toolApproval', 'uiAction', 'viewChange', 'voiceModeChange'];
export const modelProps: string[] = ['activeConversationId', 'selectedModel', 'activeView'];

export const testProp: any = getProps({props: properties});
export const props = testProp[0], watch = testProp[1], emitProbs: any = Object.keys(watch);
emitProbs.push('modelchanged', 'update:modelValue');
for (let props of modelProps) { emitProbs.push('update:'+props) }

/**
 * Represents the Essential JS 2 VueJS AIAssistView Component
 * ```vue
 * <ejs-aiassistview></ejs-aiassistview>
 * ```
 */
export let AIAssistViewComponent: DefineVueComponent<AIAssistViewModel> =  vueDefineComponent({
    name: 'AIAssistViewComponent',
    mixins: [ComponentBase],
    props: props,
    watch: watch,
    emits: emitProbs,
    model: { event: 'modelchanged' },
    provide() { return { custom: this.custom } },
    data() {
        return {
            ej2Instances: new AIAssistView({}) as any,
            propKeys: properties as string[],
            models: modelProps as string[],
            hasChildDirective: true as boolean,
            hasInjectedModules: false as boolean,
            tagMapper: {"e-views":"e-view"} as { [key: string]: Object },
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
        addAttachments(files: Object[] | Object): void {
            return this.ej2Instances.addAttachments(files);
        },
        addPromptResponse(response: string | Object, isFinalUpdate: boolean, details?: Object): void {
            return this.ej2Instances.addPromptResponse(response, isFinalUpdate, details);
        },
        addResponseFile(file: Object): void {
            return this.ej2Instances.addResponseFile(file);
        },
        clearQueue(): void {
            return this.ej2Instances.clearQueue();
        },
        closeModal(): void {
            return this.ej2Instances.closeModal();
        },
        createConversation(): string {
            return this.ej2Instances.createConversation();
        },
        deleteAllConversations(): void {
            return this.ej2Instances.deleteAllConversations();
        },
        deleteConversation(id: string): boolean {
            return this.ej2Instances.deleteConversation(id);
        },
        destroy(): void {
            return this.ej2Instances.destroy();
        },
        executePrompt(prompt: string | Object[]): void {
            return this.ej2Instances.executePrompt(prompt);
        },
        executeTool(name: string, args?: undefined): Object {
            return this.ej2Instances.executeTool(name, args);
        },
        exportConversation(format: string): string {
            return this.ej2Instances.exportConversation(format);
        },
        failResponse(message: string): void {
            return this.ej2Instances.failResponse(message);
        },
        focusPromptInput(): void {
            return this.ej2Instances.focusPromptInput();
        },
        forkConversation(messageId?: string): string {
            return this.ej2Instances.forkConversation(messageId);
        },
        getBranches(): Object[] {
            return this.ej2Instances.getBranches();
        },
        getConversationUsage(): Object {
            return this.ej2Instances.getConversationUsage();
        },
        getMessages(): undefined[] {
            return this.ej2Instances.getMessages();
        },
        getRuntime(): Object {
            return this.ej2Instances.getRuntime();
        },
        openBranchList(): void {
            return this.ej2Instances.openBranchList();
        },
        openModal(): void {
            return this.ej2Instances.openModal();
        },
        regenerateResponse(messageId?: string): void {
            return this.ej2Instances.regenerateResponse(messageId);
        },
        registerClientAction(name: string, handler: Object, options?: Object): Object {
            return this.ej2Instances.registerClientAction(name, handler, options);
        },
        registerToolUI(tool: Object): void {
            return this.ej2Instances.registerToolUI(tool);
        },
        restoreCheckpoint(checkpointId: string): Object {
            return this.ej2Instances.restoreCheckpoint(checkpointId);
        },
        scrollToBottom(): void {
            return this.ej2Instances.scrollToBottom();
        },
        selectConversation(id: string): void {
            return this.ej2Instances.selectConversation(id);
        },
        setOnline(online: boolean): void {
            return this.ej2Instances.setOnline(online);
        },
        setPromptText(text: string): void {
            return this.ej2Instances.setPromptText(text);
        },
        setQuotedText(text: string | null, sourceMessageId?: string): void {
            return this.ej2Instances.setQuotedText(text, sourceMessageId);
        },
        startVoiceMode(): void {
            return this.ej2Instances.startVoiceMode();
        },
        stopResponse(): void {
            return this.ej2Instances.stopResponse();
        },
        stopVoiceMode(): void {
            return this.ej2Instances.stopVoiceMode();
        },
    }
});

export type AIAssistViewComponent = typeof ComponentBase & {
    ej2Instances: AIAssistView;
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
    addAttachments(files: Object[] | Object): void;
    addPromptResponse(response: string | Object, isFinalUpdate: boolean, details?: Object): void;
    addResponseFile(file: Object): void;
    clearQueue(): void;
    closeModal(): void;
    createConversation(): string;
    deleteAllConversations(): void;
    deleteConversation(id: string): boolean;
    destroy(): void;
    executePrompt(prompt: string | Object[]): void;
    executeTool(name: string, args?: undefined): Object;
    exportConversation(format: string): string;
    failResponse(message: string): void;
    focusPromptInput(): void;
    forkConversation(messageId?: string): string;
    getBranches(): Object[];
    getConversationUsage(): Object;
    getMessages(): undefined[];
    getRuntime(): Object;
    openBranchList(): void;
    openModal(): void;
    regenerateResponse(messageId?: string): void;
    registerClientAction(name: string, handler: Object, options?: Object): Object;
    registerToolUI(tool: Object): void;
    restoreCheckpoint(checkpointId: string): Object;
    scrollToBottom(): void;
    selectConversation(id: string): void;
    setOnline(online: boolean): void;
    setPromptText(text: string): void;
    setQuotedText(text: string | null, sourceMessageId?: string): void;
    startVoiceMode(): void;
    stopResponse(): void;
    stopVoiceMode(): void
};

export const AIAssistViewPlugin = {
    name: 'ejs-aiassistview',
    install(Vue: any) {
        Vue.component(AIAssistViewPlugin.name, AIAssistViewComponent);
        Vue.component(ViewPlugin.name, ViewDirective);
        Vue.component(ViewsPlugin.name, ViewsDirective);

    }
}