/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

type UtilRequiredKeys<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

export type DatapointDTO = BaseDatapointDto &
  (
    | BaseDatapointDtoTypeMapping<"string", StringTextDataPointDTO>
    | BaseDatapointDtoTypeMapping<"number", NumTextDataPointDTO>
    | BaseDatapointDtoTypeMapping<"select", SelectDataPointDTO>
  );

export interface CreateSurveyRequest {
  name: string;
  title: string;
  description: string;
}

export interface BasicSurveyResDTO {
  id: string;
  name: string;
  /** @format int64 */
  questionCount: number;
  title: string;
  description: string;
}

export interface DetailedSurveyResDTO {
  id: string;
  name: string;
  /** @format int64 */
  questionCount: number;
  title: string;
  description: string;
  dataPoints: DatapointDTO[];
}

export type NumTextDataPointDTO = UtilRequiredKeys<
  BaseDatapointDto,
  "id" | "label" | "surveyId" | "position" | "isRequired"
> & {
  numType: NumTextDataPointDtoNumTypeEnum;
  maxValue?: number;
  minValue?: number;
  defaultValue?: number;
};

export type SelectDataPointDTO = UtilRequiredKeys<
  BaseDatapointDto,
  "id" | "label" | "surveyId" | "position" | "isRequired"
> & {
  allowedValues: string[];
};

export type StringTextDataPointDTO = UtilRequiredKeys<
  BaseDatapointDto,
  "id" | "label" | "surveyId" | "position" | "isRequired"
> & {
  stringType: StringTextDataPointDtoStringTypeEnum;
  defaultValue?: string;
  /** @format int32 */
  minLength?: number;
  /** @format int32 */
  maxLength?: number;
};

interface BaseDatapointDto {
  id: string;
  label: string;
  surveyId: string;
  /** @format int32 */
  position: number;
  isRequired: boolean;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  type: string;
}

type BaseDatapointDtoTypeMapping<Key, Type> = {
  type: Key;
} & Type;

export enum NumTextDataPointDtoNumTypeEnum {
  INT = "INT",
  FLOAT = "FLOAT",
}

export enum StringTextDataPointDtoStringTypeEnum {
  SHORT = "SHORT",
  LONG = "LONG",
}
