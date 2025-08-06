import { EnumImagePixelFormat, CaptureVisionRouter, BarcodeResultItem, MultiFrameResultCrossFilter } from 'dynamsoft-barcode-reader-bundle';
import { Camera, FramePipeline } from '@scannerproxy/dm-camera';
declare class EasyBarcodeScanner {
    static get license(): string;
    static set license(value: string);
    /**
     * Presets: "ReadSingleBarcode", "ReadBarcodes_SpeedFirst"
     */
    templateName: string;
    _cvRouter: CaptureVisionRouter;
    _filter: MultiFrameResultCrossFilter;
    EnumBarcodeFormat: {
        /**No barcode format in BarcodeFormat*/
        BF_NULL: bigint;
        /**All supported formats in BarcodeFormat*/
        BF_ALL: bigint;
        /**Use the default barcode format settings*/
        BF_DEFAULT: bigint;
        /**Combined value of BF_CODABAR, BF_CODE_128, BF_CODE_39, BF_CODE_39_Extended, BF_CODE_93, BF_EAN_13, BF_EAN_8, INDUSTRIAL_25, BF_ITF, BF_UPC_A, BF_UPC_E, BF_MSI_CODE;  */
        BF_ONED: bigint;
        /**Combined value of BF_GS1_DATABAR_OMNIDIRECTIONAL, BF_GS1_DATABAR_TRUNCATED, BF_GS1_DATABAR_STACKED, BF_GS1_DATABAR_STACKED_OMNIDIRECTIONAL, BF_GS1_DATABAR_EXPANDED, BF_GS1_DATABAR_EXPANDED_STACKED, BF_GS1_DATABAR_LIMITED*/
        BF_GS1_DATABAR: bigint;
        /**Code 39 */
        BF_CODE_39: bigint;
        /**Code 128 */
        BF_CODE_128: bigint;
        /**Code 93 */
        BF_CODE_93: bigint;
        /**Codabar */
        BF_CODABAR: bigint;
        /**Interleaved 2 of 5 */
        BF_ITF: bigint;
        /**EAN-13 */
        BF_EAN_13: bigint;
        /**EAN-8 */
        BF_EAN_8: bigint;
        /**UPC-A */
        BF_UPC_A: bigint;
        /**UPC-E */
        BF_UPC_E: bigint;
        /**Industrial 2 of 5 */
        BF_INDUSTRIAL_25: bigint;
        /**CODE39 Extended */
        BF_CODE_39_EXTENDED: bigint;
        /**GS1 Databar Omnidirectional*/
        BF_GS1_DATABAR_OMNIDIRECTIONAL: bigint;
        /**GS1 Databar Truncated*/
        BF_GS1_DATABAR_TRUNCATED: bigint;
        /**GS1 Databar Stacked*/
        BF_GS1_DATABAR_STACKED: bigint;
        /**GS1 Databar Stacked Omnidirectional*/
        BF_GS1_DATABAR_STACKED_OMNIDIRECTIONAL: bigint;
        /**GS1 Databar Expanded*/
        BF_GS1_DATABAR_EXPANDED: bigint;
        /**GS1 Databar Expaned Stacked*/
        BF_GS1_DATABAR_EXPANDED_STACKED: bigint;
        /**GS1 Databar Limited*/
        BF_GS1_DATABAR_LIMITED: bigint;
        /**Patch code. */
        BF_PATCHCODE: bigint;
        /**PDF417 */
        BF_CODE_32: bigint;
        /**PDF417 */
        BF_PDF417: bigint;
        /**QRCode */
        BF_QR_CODE: bigint;
        /**DataMatrix */
        BF_DATAMATRIX: bigint;
        /**AZTEC */
        BF_AZTEC: bigint;
        /**MAXICODE */
        BF_MAXICODE: bigint;
        /**Micro QR Code*/
        BF_MICRO_QR: bigint;
        /**Micro PDF417*/
        BF_MICRO_PDF417: bigint;
        /**GS1 Composite Code*/
        BF_GS1_COMPOSITE: bigint;
        /**MSI Code*/
        BF_MSI_CODE: bigint;
        BF_CODE_11: bigint;
        BF_TWO_DIGIT_ADD_ON: bigint;
        BF_FIVE_DIGIT_ADD_ON: bigint;
        BF_MATRIX_25: bigint;
        /**Combined value of BF2_USPSINTELLIGENTMAIL, BF2_POSTNET, BF2_PLANET, BF2_AUSTRALIANPOST, BF2_RM4SCC.*/
        BF_POSTALCODE: bigint;
        /**Nonstandard barcode */
        BF_NONSTANDARD_BARCODE: bigint;
        /**USPS Intelligent Mail.*/
        BF_USPSINTELLIGENTMAIL: bigint;
        /**Postnet.*/
        BF_POSTNET: bigint;
        /**Planet.*/
        BF_PLANET: bigint;
        /**Australian Post.*/
        BF_AUSTRALIANPOST: bigint;
        /**Royal Mail 4-State Customer Barcode.*/
        BF_RM4SCC: bigint;
        /**KIX.*/
        BF_KIX: bigint;
        /**DotCode.*/
        BF_DOTCODE: bigint;
        /**_PHARMACODE_ONE_TRACK.*/
        BF_PHARMACODE_ONE_TRACK: bigint;
        /**PHARMACODE_TWO_TRACK.*/
        BF_PHARMACODE_TWO_TRACK: bigint;
        /**PHARMACODE.*/
        BF_PHARMACODE: bigint;
        /**Telepen*/
        BF_TELEPEN: bigint;
        /**Telepen Numeric. A variation of the Telepen format optimized for encoding numeric data only.*/
        BF_TELEPEN_NUMERIC: bigint;
    };
    camera: Camera;
    _resultCtx?: CanvasRenderingContext2D;
    barcodeFillStyle: string | CanvasGradient | CanvasPattern;
    barcodeStrokeStyle: string | CanvasGradient | CanvasPattern;
    barcodeLineWidth: number;
    _isBeepOnUniqueRead: boolean;
    get isBeepOnUniqueRead(): boolean;
    set isBeepOnUniqueRead(value: boolean);
    _isVibrateOnUniqueRead: boolean;
    get isVibrateOnUniqueRead(): boolean;
    set isVibrateOnUniqueRead(value: boolean);
    _framePipeline: FramePipeline;
    _bAddToBodyWhenOpen: boolean;
    decodeInterval: number;
    get videoFit(): "cover" | "contain" | "fill";
    set videoFit(value: "cover" | "contain" | "fill");
    get decodedBarcodeVisible(): boolean;
    set decodedBarcodeVisible(value: boolean);
    _isSaveOriginalCanvas: boolean;
    get isSaveOriginalCanvas(): boolean;
    set isSaveOriginalCanvas(value: boolean);
    lastFrameSourceType: 'video' | 'file';
    _originalImage: {
        canvas?: HTMLCanvasElement;
        u8?: Uint8ClampedArray;
        width?: number;
        height?: number;
    };
    get originalCanvas(): HTMLCanvasElement;
    onFrameRead: (txts: string[], detail: {
        barcodeResultItems: BarcodeResultItem[];
        errorCode: number;
        errorString: string;
    }) => void | any;
    onUniqueRead: (txt: string, detail: {
        barcodeResultItem: BarcodeResultItem;
        errorCode: number;
        errorString: string;
    }) => void | any;
    static createInstance(): Promise<EasyBarcodeScanner>;
    static createInstance(uiPath: string): Promise<EasyBarcodeScanner>;
    static createInstance(uiElement: HTMLElement): Promise<EasyBarcodeScanner>;
    static createInstance(ui?: string | HTMLElement): Promise<EasyBarcodeScanner>;
    getUIElement(): HTMLElement;
    setScanRegion(regionBox: {
        width?: number;
        height?: number;
        unit?: 'view-size' | 'view-min';
        center?: {
            x: number;
            y: number;
        };
        maskStyle?: Partial<CSSStyleDeclaration>;
        borderStyle?: Partial<CSSStyleDeclaration>;
        innerUi?: Node | string;
    }): void;
    open(): Promise<void>;
    close(): void;
    pause(): void;
    showOpenFilePicker(inputOptions?: {
        accept?: string;
        multiple?: boolean;
        onchange?: (this: HTMLInputElement, ev: Event) => any;
        isSaveOriginalCanvas: boolean;
    }): HTMLInputElement;
    decodeFile(blob: Blob, isSaveOriginalCanvas?: boolean): Promise<{
        barcodeResultItems: BarcodeResultItem[];
        errorCode: number;
        errorString: string;
        originalCanvas?: HTMLCanvasElement;
    }>;
    decodeBuffer(bytes: Uint8Array | Uint8ClampedArray, width: number, height: number, stride: number, format: EnumImagePixelFormat, templateName?: string): Promise<{
        barcodeResultItems: BarcodeResultItem[];
        errorCode: number;
        errorString: string;
    }>;
    _loopDecodingTaskId: number;
    _isLoopingDecoding: boolean;
    _loopDecoding(taskId: number): Promise<void>;
    turnOnTorch(): Promise<void>;
    turnOffTorch(): Promise<void>;
    turnAutoTorch(): void;
    videoXY2AbsoluteLT(points: {
        x: number;
        y: number;
    }[]): {
        left: number;
        top: number;
    }[];
    videoXY2FixedLT(points: {
        x: number;
        y: number;
    }[]): {
        left: number;
        top: number;
    }[];
    getVisibleAreaInVideoXY(config: {
        isConsiderRegionBox?: boolean;
        rounded?: boolean;
    }): {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    dispose(): void;
    static scan(): Promise<string>;
    static scan(uiPath: string): Promise<string>;
    static scan(uiElement: HTMLElement): Promise<string>;
    static scan(ui?: string | HTMLElement): Promise<string>;
}
export default EasyBarcodeScanner;
//# sourceMappingURL=index.d.ts.map