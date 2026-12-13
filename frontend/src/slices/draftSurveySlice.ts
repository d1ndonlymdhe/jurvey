import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
    DatapointDTO,
    DetailedSurveyResDTO, NumTextDataPointDtoNumTypeEnum, StringTextDataPointDtoStringTypeEnum,
} from "../api/data-contracts.ts";
import { LoadingState, LoadingStateType, SurveyAPI } from "./surveysSlice.ts";
import { createAppSelector } from "../hooks.ts";

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type DraftType<T> = DistributiveOmit<T, "id"> & {
    draftId: string
    id: string | null,
    syncStatus: LoadingStateType,
    syncErrorMsg: string | null
}


export type DraftDataPoint = DraftType<DatapointDTO> & {
    position: number,
}
export type DraftSurvey = DraftType<Omit<DetailedSurveyResDTO, "dataPoints">> & {
    dataPoints: Record<string, DraftDataPoint>
}

export function NewDraftSurvey(): DraftSurvey {
    return {
        draftId: crypto.randomUUID(),
        syncStatus: LoadingState.IDLE,
        syncErrorMsg: null,
        id: null,
        name: "",
        description: "",
        title: "",
        dataPoints: {},
        questionCount: 0,
    }
}

export function NewDraftTextDataPoint(label: string, draftSurveyId: string, position: number): DraftDataPoint {
    return {
        isRequired: false,
        id: null,
        draftId: crypto.randomUUID(),
        type: "string",
        stringType: StringTextDataPointDtoStringTypeEnum.SHORT,
        surveyId: draftSurveyId,
        label: label,
        syncStatus: "IDLE",
        syncErrorMsg: null,
        position: position
    }
}

export function NewDraftNumberDataPoint(label: string, draftSurveyId: string, position: number): DraftDataPoint {
    return {
        isRequired: false,
        id: null,
        draftId: crypto.randomUUID(),
        type: "number",
        numType: NumTextDataPointDtoNumTypeEnum.INT,
        surveyId: draftSurveyId,
        label: label,
        syncStatus: "IDLE",
        syncErrorMsg: null,
        position: position
    }
}

export function NewDraftSelectDatapoint(label: string, allowedValues: string[], draftSurveyId: string, position: number): DraftDataPoint {
    return {
        id: null,
        draftId: crypto.randomUUID(),
        type: "select",
        allowedValues: allowedValues,
        surveyId: draftSurveyId,
        label: label,
        syncStatus: "IDLE",
        syncErrorMsg: null,
        isRequired: false,
        position: position
    }
}

function DraftDataPointToDataPoint(draftDataPoint: DraftDataPoint,idx:number): DetailedSurveyResDTO["dataPoints"][number] {
    if(draftDataPoint.type == "select"){
        return {
            id: draftDataPoint.id || "",
            surveyId: draftDataPoint.surveyId,
            label: draftDataPoint.label,
            type: draftDataPoint.type,
            position: idx,
            isRequired: draftDataPoint.isRequired,
            allowedValues: (draftDataPoint.type == "select" ? draftDataPoint.allowedValues : []),

        }
    }
    else if(draftDataPoint.type == "string"){
        return {
            id: draftDataPoint.id || "",
            surveyId: draftDataPoint.surveyId,
            label: draftDataPoint.label,
            type: draftDataPoint.type,
            position: idx,
            isRequired: draftDataPoint.isRequired,
            stringType: draftDataPoint.stringType,
            defaultValue: draftDataPoint.defaultValue
        }
    }
    else if(draftDataPoint.type == "number"){
        return {
            id: draftDataPoint.id || "",
            surveyId: draftDataPoint.surveyId,
            label: draftDataPoint.label,
            type: draftDataPoint.type,
            position: idx,
            isRequired: draftDataPoint.isRequired,
            numType: draftDataPoint.numType,
            defaultValue: draftDataPoint.defaultValue
        }
    }else{
        throw new Error("Unrecognised Data Type")
    }

}

function DataPointToDraftDatapoint(dataPoint: DatapointDTO, idx: number): DraftDataPoint {
    const draftDataPoint = {
        ...dataPoint,
        draftId: dataPoint.id,
        syncStatus: LoadingState.LOADED,
        syncErrorMsg: null,
        position: idx
    };

    if(dataPoint.type == "select"){
        return draftDataPoint;
    }
    else if(dataPoint.type == "string"){
        return draftDataPoint;
    }
    else if(dataPoint.type == "number"){
        return draftDataPoint;
    }else{
        throw new Error("Unrecognised Data Type")
    }
}

function DraftSurveyToSurveyRes(draftSurvey: DraftSurvey): DetailedSurveyResDTO {
    const dataPoints = Object.values(draftSurvey.dataPoints).map(DraftDataPointToDataPoint);
    return {
        id: draftSurvey.id || "",
        dataPoints: dataPoints,
        questionCount: dataPoints.length,
        description: draftSurvey.description,
        name: draftSurvey.name,
        title: draftSurvey.title,
    }
}

export const createFromDraft = createAsyncThunk<DetailedSurveyResDTO, DraftSurvey>("surveys/draft/create", async (data: DraftSurvey) => {
    return await SurveyAPI.createFromDraft(DraftSurveyToSurveyRes(data));
})

export const editFromDraft = createAsyncThunk<DetailedSurveyResDTO, DraftSurvey>("surveys/draft/edit", async (data: DraftSurvey) => {
    const r = SurveyAPI.editSurvey(data.draftId, DraftSurveyToSurveyRes(data));
    return await r;
})

export const fetchDetailedSurvey = createAsyncThunk<DetailedSurveyResDTO, string>("surveys/detailed/fetch", async (surveyId) => {
    return await SurveyAPI.getSurvey(surveyId);
})

export const selectDraftSurveyWithId = createAppSelector([
    (state) => state.draftSurvey,
    (_state, draftSurveyId: string | null) => draftSurveyId
], (draftSurveys, draftSurveyId) => draftSurveyId ? draftSurveys.data[draftSurveyId] : undefined)

export const draftSurveySlice = createSlice({
    name: "draftSurveys",
    initialState: {
        data: {} as Record<string, DraftSurvey>
    },
    reducers: {
        saveDraftSurvey: (state, action: PayloadAction<DraftSurvey>) => {
            const { draftId } = action.payload;
            state.data[draftId] = action.payload;
            state.data[draftId].syncStatus = LoadingState.IDLE;
        },
        addDatapoint(state, action: PayloadAction<DraftDataPoint>) {
            const { surveyId, draftId } = action.payload;
            const existing = state.data[surveyId];
            if (existing) {
                const existingDatapoint = existing.dataPoints[draftId];
                if (!existingDatapoint) {
                    existing.dataPoints[draftId] = action.payload;
                }
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createFromDraft.pending, (state, action) => {
                const draftSurveyId = action.meta.arg.draftId;
                const existing = state.data[draftSurveyId]
                if (existing) {
                    existing.syncStatus = "LOADING"
                }
            })
            .addCase(createFromDraft.fulfilled, (state, action) => {
                const draftSurveyId = action.meta.arg.draftId;
                const res = action.payload;
                const existing = state.data[draftSurveyId]

                if (existing) {
                    existing.syncStatus = "LOADED";
                    existing.id = res.id;
                    // Point the draftId to real id too (may break need to find correct usage)
                    existing.draftId = res.id;
                    // Later update database itself with ordering
                    existing.dataPoints = Object.fromEntries(res.dataPoints.map((d, idx) => {
                        return [d.id, DataPointToDraftDatapoint(d, idx)]
                    }))
                }
            })
            .addCase(createFromDraft.rejected, (state, action) => {
                const draftSurveyId = action.meta.arg.draftId;
                const existing = state.data[draftSurveyId]
                if (existing) {
                    existing.syncStatus = LoadingState.ERROR;
                    existing.syncErrorMsg = action.error.message || null;
                }
            })
            .addCase(editFromDraft.pending, (state, action) => {
                const draftSurveyId = action.meta.arg.draftId;
                const existing = state.data[draftSurveyId]
                if (existing) {
                    existing.syncStatus = "LOADING"
                }
            })
            .addCase(editFromDraft.fulfilled, (state, action) => {
                const draftSurveyId = action.meta.arg.draftId;
                const res = action.payload;
                const existing = state.data[draftSurveyId]

                if (existing) {
                    existing.syncStatus = "LOADED";
                    existing.id = res.id;
                    // Point the draftId to real id too (may break need to find correct usage)
                    existing.draftId = res.id;
                    existing.dataPoints = Object.fromEntries(res.dataPoints.map((d, idx) => {
                        return [d.id, DataPointToDraftDatapoint(d, idx)]
                    }))
                }
            })
            .addCase(editFromDraft.rejected, (state, action) => {
                const draftSurveyId = action.meta.arg.draftId;
                const existing = state.data[draftSurveyId]
                if (existing) {
                    existing.syncStatus = LoadingState.ERROR;
                    existing.syncErrorMsg = action.error.message || null;
                }
            })
            .addCase(
                fetchDetailedSurvey.pending, (state, action) => {
                    const surveyId = action.meta.arg;
                    const alreadyIncluded = state.data[surveyId];
                    if (!alreadyIncluded) {
                        state.data[surveyId] = {
                            draftId: surveyId,
                            syncStatus: LoadingState.LOADING,
                            questionCount: 0,
                            dataPoints: {},
                            syncErrorMsg: null,
                            id: surveyId,
                            description: "",
                            title: "",
                            name: "",
                        }
                    } else {
                        alreadyIncluded.syncErrorMsg = null;
                        alreadyIncluded.syncStatus = LoadingState.LOADING;
                    }
                }
            )
            .addCase(fetchDetailedSurvey.fulfilled, (state, action) => {
                const res = action.payload;
                const alreadyIncluded = state.data[res.id]
                if (!alreadyIncluded) {
                    state.data[res.id] = {
                        draftId: res.id,
                        ...res,
                        syncStatus: LoadingState.LOADED,
                        syncErrorMsg: null,
                        dataPoints: Object.fromEntries(res.dataPoints.map((d, idx) => {
                            return [d.id, DataPointToDraftDatapoint(d, idx)]
                        }))
                    }
                } else {
                    Object.assign(alreadyIncluded, {
                        draftId: res.id,
                        ...res,
                        syncStatus: LoadingState.LOADED,
                        syncErrorMsg: null,
                        dataPoints: Object.fromEntries(res.dataPoints.map((d, idx) => {
                            return [d.id, DataPointToDraftDatapoint(d, idx)]
                        }))
                    });
                }
            }
            )
            .addCase(fetchDetailedSurvey.rejected, (state, action) => {
                const surveyId = action.meta.arg;
                const alreadyIncluded = state.data[surveyId];
                if (!alreadyIncluded) {
                    state.data[surveyId] = {
                        draftId: surveyId,
                        syncStatus: LoadingState.ERROR,
                        questionCount: 0,
                        dataPoints: {},
                        syncErrorMsg: action.error.message || null,
                        id: surveyId,
                        description: "",
                        title: "",
                        name: "",
                    }
                } else {
                    alreadyIncluded.syncStatus = LoadingState.ERROR;
                    alreadyIncluded.syncErrorMsg = action.error.message || null;

                }
            })
    },

})

export default draftSurveySlice.reducer;
export const { saveDraftSurvey } = draftSurveySlice.actions;