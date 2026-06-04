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

export interface NotificationsGithubComVaudKKNrsNotificationsInternalModelsNotification {
  createdAt?: string;
  eventType?: string;
  id?: string;
  isRead?: boolean;
  payload?: object;
  referralCode?: string;
  referralId?: string;
  sourceOrganizationId?: string;
  targetFacilityCode?: string;
  targetOrganizationId?: string;
  updatedAt?: string;
}

export interface NotificationsInternalHandlerErrorResponse {
  error?: string;
  message?: string;
}

export interface NotificationsInternalHandlerNotificationListResponse {
  items?: NotificationsGithubComVaudKKNrsNotificationsInternalModelsNotification[];
}

export interface NotificationsInternalHandlerStatusResponse {
  message?: string;
  status?: string;
}
