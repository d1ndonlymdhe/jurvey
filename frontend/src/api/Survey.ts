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

import {
  BasicSurveyResDTO,
  CreateSurveyRequest,
  DetailedSurveyResDTO,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Survey<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * No description
   *
   * @tags Survey API
   * @name GetAllSurvey
   * @request GET:/survey
   * @secure
   */
  getAllSurvey = (params: RequestParams = {}) =>
    this.request<BasicSurveyResDTO[], any>({
      path: `/survey`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags Survey API
   * @name CreateSurvey
   * @request POST:/survey
   * @secure
   */
  createSurvey = (data: CreateSurveyRequest, params: RequestParams = {}) =>
    this.request<BasicSurveyResDTO, any>({
      path: `/survey`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * No description
   *
   * @tags Survey API
   * @name GetSurvey
   * @request GET:/survey/{surveyId}
   * @secure
   */
  getSurvey = (surveyId: string, params: RequestParams = {}) =>
    this.request<DetailedSurveyResDTO, any>({
      path: `/survey/${surveyId}`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags Survey API
   * @name EditSurvey
   * @request POST:/survey/{surveyId}
   * @secure
   */
  editSurvey = (
    surveyId: string,
    data: DetailedSurveyResDTO,
    params: RequestParams = {},
  ) =>
    this.request<DetailedSurveyResDTO, any>({
      path: `/survey/${surveyId}`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * No description
   *
   * @tags Survey API
   * @name CreateFromDraft
   * @request POST:/survey/draft
   * @secure
   */
  createFromDraft = (data: DetailedSurveyResDTO, params: RequestParams = {}) =>
    this.request<DetailedSurveyResDTO, any>({
      path: `/survey/draft`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
}
