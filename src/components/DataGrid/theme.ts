import { themeQuartz } from "ag-grid-community";

// Maps design tokens to AG Grid theme parameters.
export const gridTheme = themeQuartz.withParams({
  accentColor: "var(--ds-color-accent)",
  backgroundColor: "var(--ds-color-background)",
  foregroundColor: "var(--ds-color-text)",
  headerBackgroundColor: "var(--ds-color-surface)",
  fontFamily: "var(--ds-font-body)",
  spacing: "var(--ds-space-sm)",
});

/**
 * 
 *         accentColor: "#68FF8E",
        backgroundColor: "#21222C",
        borderColor: "#429356",
        borderRadius: 0,
        browserColorScheme: "dark",
        cellHorizontalPaddingScale: 0.8,
        cellTextColor: "#50F178",
        columnBorder: true,
        fontFamily: {
            googleFont: "IBM Plex Mono"
        },
        fontSize: 12,
        foregroundColor: "#68FF8E",
        headerBackgroundColor: "#21222C",
        headerFontWeight: 700,
        headerHeight: 30,
        headerTextColor: "#68FF8E",
        headerVerticalPaddingScale: 1.5,
        oddRowBackgroundColor: "#21222C",
        rangeSelectionBackgroundColor: "#FFFF0020",
        rangeSelectionBorderColor: "yellow",
        rangeSelectionBorderStyle: "dashed",
        rowBorder: true,
        rowHeight: 28,
        rowVerticalPaddingScale: 1.5,
        sidePanelBorder: true,
        spacing: 4,
        wrapperBorder: true,
        wrapperBorderRadius: 0
 * 
 */