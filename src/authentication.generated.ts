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

export interface AuthenticationDtoAcceptInviteResponse {
  email?: string;
  invite?: any;
  message?: string;
  success?: boolean;
}

export interface AuthenticationDtoAttachRoleResponse {
  message?: string;
  success?: boolean;
}

export interface AuthenticationDtoAttributeTypeSwagger {
  name?: string;
  value?: string;
}

export interface AuthenticationDtoCheckEmailResponse {
  paginationToken?: string;
  resultMetadata?: AuthenticationDtoMetadataSwagger;
  users?: AuthenticationDtoCheckEmailUserDTO[];
}

export interface AuthenticationDtoCheckEmailUserDTO {
  attributes?: AuthenticationDtoAttributeTypeSwagger[];
  enabled?: boolean;
  mfaOptions?: AuthenticationDtoMFAOptionTypeSwagger[];
  userCreateDate?: string;
  userLastModifiedDate?: string;
  userStatus?: string;
  username?: string;
}

export interface AuthenticationDtoCreateInviteRequest {
  expiresAt?: string;
  /**
   * @minLength 1
   * @maxLength 100
   */
  organizationId: string;
  /**
   * @minLength 1
   * @maxLength 255
   */
  organizationName: string;
  /**
   * @minLength 3
   * @maxLength 100
   */
  roleName: string;
  targetEmail: string;
}

export interface AuthenticationDtoInviteResponse {
  accepted?: boolean;
  createdAt?: string;
  expiresAt?: string;
  id?: string;
  organizationId?: string;
  organizationName?: string;
  roleName?: string;
  sent?: boolean;
  targetEmail?: string;
  updatedAt?: string;
}

export interface AuthenticationDtoMFAOptionTypeSwagger {
  attributeName?: string;
  deliveryMedium?: string;
}

export type AuthenticationDtoMetadataSwagger = object;

export interface AuthenticationDtoUserOrganizationMappingResponse {
  active?: boolean;
  createdAt?: string;
  id?: string;
  organizationId?: string;
  organizationName?: string;
  organizationType?: string;
  roleName?: string;
  updatedAt?: string;
  userEmail?: string;
}
