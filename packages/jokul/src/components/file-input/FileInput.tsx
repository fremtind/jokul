import clsx from "clsx";
import React, { forwardRef, useEffect, useMemo, useRef } from "react";
import { FieldGroup } from "../../components/input-group/FieldGroup.js";
import { formatBytes } from "../../utilities/formatters/bytes/formatBytes.js";
import { mergeRefs } from "../../utilities/mergeRefs.js";
import { Dropzone } from "./internal/Dropzone.js";
import { Input } from "./internal/Input.js";
import { FileInputContextProvider } from "./internal/fileInputContext.js";
import type { FileInputProps } from "./types.js";

export const FileInput = forwardRef<HTMLInputElement, FileInputProps>(
    (props, ref) => {
        const {
            accept,
            className,
            children,
            id,
            value,
            multiple = true,
            maxSizeBytes,
            onChange,
            variant,
            fileVariant = "list",
            trackingProps,
            description,
            ...rest
        } = props;

        const inputRef = useRef<HTMLInputElement>(null);
        // Må være stabil, ellers kalles en callback-ref fra forbrukeren med null og
        // elementet på nytt ved hver rendring.
        const mergedRef = useMemo(() => mergeRefs(inputRef, ref), [ref]);

        // Når en fil fjernes forsvinner knappen som hadde fokus. Flytt fokus til
        // filvelgeren så brukeren ikke havner på toppen av siden.
        const previousFileCount = useRef(value.length);
        useEffect(() => {
            const fileWasRemoved = value.length < previousFileCount.current;
            previousFileCount.current = value.length;
            const focusWasLost =
                !document.activeElement ||
                document.activeElement === document.body;
            if (fileWasRemoved && focusWasLost) {
                inputRef.current?.focus();
            }
        }, [value.length]);

        const hasFiles = value.length > 0;
        const fileCountText = hasFiles
            ? `${value.length} ${value.length === 1 ? "fil" : "filer"} valgt`
            : "Ingen filer valgt";
        const fileCountAnnouncement = (
            <p className="jkl-sr-only" aria-live="polite">
                {fileCountText}
            </p>
        );

        const fieldGroupProps = {
            ...rest,
            description: [
                description,
                maxSizeBytes !== undefined &&
                    `Maks ${formatBytes(maxSizeBytes)} per fil.`,
            ]
                .filter(Boolean)
                .join(" "),
        };

        if (variant === "small") {
            return (
                <FileInputContextProvider
                    context={{
                        accept,
                        onChange,
                        maxSizeBytes,
                        files: value,
                        fileVariant,
                    }}
                >
                    <FieldGroup
                        className={clsx(
                            "jkl-file-input",
                            "jkl-file-input--small",
                            `jkl-file-input--files-${fileVariant}`,
                            className,
                            {
                                "jkl-file-input--has-files": hasFiles,
                            },
                        )}
                        {...fieldGroupProps}
                    >
                        <Dropzone
                            trackingProps={trackingProps}
                            multiple={multiple}
                            variant={variant}
                        >
                            <div className="jkl-file-input__call-to-action">
                                <Input
                                    id={id}
                                    label="Legg til fil"
                                    multiple={multiple}
                                    trackingProps={trackingProps}
                                    variant={variant}
                                    ref={mergedRef}
                                />
                            </div>
                        </Dropzone>
                        {value.length > 0 && (
                            <ul
                                className="jkl-file-input__files"
                                aria-label="Valgte filer"
                            >
                                {children}
                            </ul>
                        )}
                        {fileCountAnnouncement}
                    </FieldGroup>
                </FileInputContextProvider>
            );
        }

        return (
            <FileInputContextProvider
                context={{
                    accept,
                    onChange,
                    maxSizeBytes,
                    files: value,
                    fileVariant,
                }}
            >
                <FieldGroup
                    className={clsx(
                        "jkl-file-input",
                        `jkl-file-input--files-${fileVariant}`,
                        className,
                        {
                            "jkl-file-input--has-files": hasFiles,
                        },
                    )}
                    {...fieldGroupProps}
                >
                    <Dropzone
                        trackingProps={trackingProps}
                        multiple={multiple}
                        variant={variant}
                    >
                        {value.length > 0 && (
                            <ul
                                className="jkl-file-input__files"
                                aria-label="Valgte filer"
                            >
                                {children}
                            </ul>
                        )}
                        <div className="jkl-file-input__call-to-action">
                            <Input
                                id={id}
                                label={
                                    multiple && hasFiles
                                        ? "Legg til flere filer"
                                        : "Legg til fil"
                                }
                                multiple={multiple}
                                trackingProps={trackingProps}
                                variant={variant}
                                ref={mergedRef}
                            />
                        </div>
                    </Dropzone>
                    {fileCountAnnouncement}
                </FieldGroup>
            </FileInputContextProvider>
        );
    },
);

FileInput.displayName = "FileInput";
