import React from "react";
import type { FileProps } from "../file/types.js";
import type { FieldGroupProps } from "../input-group/index.js";
import type { Tracking } from "../types.js";

export interface UploadedFileValidation {
    type: "TOO_LARGE" | "WRONG_TYPE";
    message: string;
}

export interface UploadedFile {
    file: File;
    validation?: UploadedFileValidation;
    state: FileProps["state"];
    /**
     * Fremdrift for opplastingen i prosent (0–100). Utelat verdien når fremdriften er
     * ukjent. Send den videre til `File` for å vise fremdriften for brukeren.
     */
    uploadProgress?: number;
}

export interface FileInputProps extends Omit<FieldGroupProps, "onChange"> {
    className?: string;
    id?: string;
    /**
     * En string som begrenser hvilke filtyper som kan velges.
     *
     * Flere filtyper kan defineres som en kommaseparert liste.
     *
     * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept
     */
    accept?: "image/*" | ".pdf" | "image/*,.pdf" | HTMLInputElement["accept"];
    maxSizeBytes?: number;
    /**
     * @default true
     */
    multiple?: boolean;
    value: UploadedFile[];
    variant?: "flexible" | "small";
    /**
     * Velg hvordan de opplastede filene skal vises. `card` viser filene som et
     * rutenett, side om side. Kan overstyres per fil ved å sette `variant` på
     * hver enkelt `File`.
     *
     * @default "list"
     */
    fileVariant?: FileProps["variant"];
    onChange: (
        e:
            | React.ChangeEvent<HTMLInputElement>
            | React.DragEvent<HTMLDivElement>,
        files: UploadedFile[],
    ) => void;
    trackingProps?: Tracking;
}
