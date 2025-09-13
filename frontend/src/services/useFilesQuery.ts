import type {FileDataGridRow} from "@/types/FileDataGridRow.ts";
import {axiosInstance} from "@/services/httpClient.ts";
import {useQuery} from "@tanstack/react-query";
import type {GridPaginationModel, GridSortModel} from "@mui/x-data-grid";

export function useFilesQuery({
                                  paginationModel,
                                  sortModel,
                              }: {
    paginationModel: GridPaginationModel;
    sortModel: GridSortModel;
}) {
    return useQuery({
        queryKey: ["files", {paginationModel, sortModel}],
        queryFn: async () => {
            const sortField =
                sortModel.length > 0 ? sortModel[0].field : "dateUploaded";
            const sortOrder = sortModel.length > 0 ? sortModel[0].sort : "asc";

            type Response = {
                totalFilesCount: number;
                files: FileDataGridRow[];
            };

            // /files?page=0&pageSize=10&sortField=dateUploaded&sortOrder=asc
            const {data} = await axiosInstance.get<Response>(`/files`, {
                params: {
                    page: paginationModel.page,
                    pageSize: paginationModel.pageSize,
                    sortField,
                    sortOrder,
                },
            });

            return data;
        },
    });
}