import {readPreviewConfig} from "../config/Config.ts";
import {UspWidget} from "../../components/UspWidget.tsx";
import {TranslationStateProvider} from "../../state/Translation/TranslationStateProvider.tsx";

type Props = {
    contract?: unknown;
};

export const WidgetView = ({ contract }: Props) => {
    const config = readPreviewConfig(contract);

    return <TranslationStateProvider translations={config.translations}>
        <UspWidget config={config} />
    </TranslationStateProvider>
};
