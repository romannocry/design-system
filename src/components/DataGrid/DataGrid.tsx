import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { AgGridReact, type AgGridReactProps } from "ag-grid-react";
import { gridTheme } from "./theme";

ModuleRegistry.registerModules([AllCommunityModule]);

export type DataGridProps<T> = AgGridReactProps<T> & { height?: number | string };

export function DataGrid<T>({ height = 400, defaultColDef, ...props }: DataGridProps<T>) {
  return (
    <div style={{ height, width: "100%" }}>
      <AgGridReact<T>
        theme={gridTheme}
        {...props}
        defaultColDef={{ sortable: true, filter: true, resizable: true, flex: 1, minWidth: 120, ...defaultColDef }}
      />
    </div>
  );
}
