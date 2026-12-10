import { redirect } from "next/navigation";
import { LoadThemeDraft } from "./_components/LoadThemeDraft.js";
import {
    THEME_DRAFT_QUERY_PARAM,
    parseThemeDraftSearchParam,
} from "./_shared/themeDraftPayload";

export default async function ThemeBuilderPage({
    searchParams,
}: PageProps<"/temabygger">) {
    const serializedDraft = (await searchParams)[THEME_DRAFT_QUERY_PARAM];
    const draft = parseThemeDraftSearchParam(
        typeof serializedDraft === "string" ? serializedDraft : undefined,
    );

    if (!draft) {
        redirect("/temabygger/identitet");
    }

    return <LoadThemeDraft draft={draft} />;
}
