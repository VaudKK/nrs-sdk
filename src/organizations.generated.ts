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

export interface OrganizationsApiCreateOrganizationRequest {
  county?: number;
  facility_code?: string;
  lat?: number;
  level?: number;
  lng?: number;
  name: string;
  organization_type: "facility" | "service";
  ownership_type?: "public" | "private" | "faith_based";
  sub_county?: string;
  supported_insurers?: string[];
  transport_available?: boolean;
  ward?: string;
}

export interface OrganizationsApiCreateServiceRequest {
  availability: "available" | "limited" | "unavailable";
  notes?: string;
  service_name: string;
  service_type?: string;
}

export interface OrganizationsApiCreateServiceRequestMessageRequest {
  body: string;
  currency?: string;
  message_type: "comment" | "clarification" | "bid" | "answer";
  proposed_amount?: number;
  sender_organization_id: string;
}

export interface OrganizationsApiCreateServiceRequestRequest {
  needed_by?: string;
  priority?: "low" | "normal" | "high" | "urgent";
  provider_organization_id: string;
  referral_code?: string;
  referral_id?: string;
  request_details: string;
  requesting_organization_id: string;
  service_id: string;
}

export interface OrganizationsApiFacilityCodeValidationResponse {
  facilityId?: string;
  valid?: boolean;
}

export interface OrganizationsApiReviewOrganizationVerificationRequest {
  decision: "verified" | "rejected";
  reason: string;
}

export interface OrganizationsApiUpdateOrganizationRequest {
  county?: number;
  facility_code?: string;
  lat?: number;
  level?: number;
  lng?: number;
  name: string;
  organization_type: "facility" | "service";
  ownership_type?: "public" | "private" | "faith_based";
  sub_county?: string;
  supported_insurers?: string[];
  transport_available?: boolean;
  ward?: string;
}

export interface OrganizationsApiUpdateServiceRequest {
  availability: "available" | "limited" | "unavailable";
  notes?: string;
  service_name: string;
  service_type?: string;
}

export interface OrganizationsApiUpdateServiceRequestStatusRequest {
  eta?: string;
  provider_organization_id: string;
  response_notes?: string;
  status: "accepted" | "rejected" | "completed" | "cancelled";
}

export type OrganizationsGinH = Record<string, any>;

export interface OrganizationsModelOrganization {
  county?: number;
  created_at?: string;
  deleted?: boolean;
  facility_code?: string;
  id?: string;
  is_verified?: boolean;
  lat?: number;
  level?: number;
  lng?: number;
  name?: string;
  organization_type?: string;
  ownership_type?: string;
  sub_county?: string;
  supported_insurers?: string[];
  transport_available?: boolean;
  updated_at?: string;
  ward?: string;
}

export interface OrganizationsModelService {
  availability?: string;
  created_at?: string;
  deleted?: boolean;
  id?: string;
  notes?: string;
  organization_id?: string;
  service_name?: string;
  service_type?: string;
  updated_at?: string;
}

export interface OrganizationsModelServiceRequest {
  created_at?: string;
  deleted?: boolean;
  eta?: string;
  id?: string;
  needed_by?: string;
  priority?: string;
  provider_organization_id?: string;
  referral_code?: string;
  referral_id?: string;
  request_details?: string;
  requesting_organization_id?: string;
  response_notes?: string;
  service_id?: string;
  status?: string;
  updated_at?: string;
}

export interface OrganizationsModelServiceRequestMessage {
  body?: string;
  created_at?: string;
  currency?: string;
  deleted?: boolean;
  id?: string;
  message_type?: string;
  proposed_amount?: number;
  sender_organization_id?: string;
  service_request_id?: string;
  updated_at?: string;
}

export interface OrganizationsRepoServiceProviderCandidate {
  county?: number;
  provider_facility_code?: string;
  provider_organization_id?: string;
  provider_organization_name?: string;
  service_id?: string;
  service_name?: string;
  service_type?: string;
  sub_county?: string;
  supported_insurers?: string;
}

export interface OrganizationsUtilsPaginatedResponseModelOrganization {
  data?: OrganizationsModelOrganization[];
  pagination?: OrganizationsUtilsPagination;
}

export interface OrganizationsUtilsPaginatedResponseModelService {
  data?: OrganizationsModelService[];
  pagination?: OrganizationsUtilsPagination;
}

export interface OrganizationsUtilsPaginatedResponseModelServiceRequest {
  data?: OrganizationsModelServiceRequest[];
  pagination?: OrganizationsUtilsPagination;
}

export interface OrganizationsUtilsPaginatedResponseModelServiceRequestMessage {
  data?: OrganizationsModelServiceRequestMessage[];
  pagination?: OrganizationsUtilsPagination;
}

export interface OrganizationsUtilsPaginatedResponseRepoServiceProviderCandidate {
  data?: OrganizationsRepoServiceProviderCandidate[];
  pagination?: OrganizationsUtilsPagination;
}

export interface OrganizationsUtilsPagination {
  pageOffset?: number;
  pageSize?: number;
  total?: number;
}
