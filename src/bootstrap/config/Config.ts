import {parseConfig, type WidgetConfig as SchemaWidgetConfig} from "./ConfigSchema.ts";
import type {WidgetActivity} from "@reactedge/framework/activity";

export type WidgetConfig = Readonly<SchemaWidgetConfig>;
export const WIDGET_ID = 'usp';

export function readPreviewConfig(rawContract: unknown): WidgetConfig {
    return Object.freeze(parseConfig(rawContract));
}

export function readWidgetConfig(
    rawContract: unknown,
    activity?: WidgetActivity
): WidgetConfig {
    try {
        const contract = readPreviewConfig(rawContract);

        activity?.log(
            'bootstrap',
            'Config resolved',
            contract
        );

        return contract;

    } catch (e) {
        activity?.log(
            'bootstrap',
            'Invalid widget contract',
            e instanceof Error? e.message: e,
            'error'
        );

        throw e;
    }
}
