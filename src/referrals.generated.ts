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

export enum ReferralsModelsServiceOfferStatus {
  ServiceOfferStatusPending = "pending",
  ServiceOfferStatusAccepted = "accepted",
  ServiceOfferStatusRejected = "rejected",
  ServiceOfferStatusWithdrawn = "withdrawn",
}

export enum ReferralsModelsReferralStatus {
  ReferralStatusOpen = "open",
  ReferralStatusPendingAcceptance = "pending_acceptance",
  ReferralStatusAccepted = "accepted",
  ReferralStatusRejected = "rejected",
  ReferralStatusCancelled = "cancelled",
  ReferralStatusClosed = "closed",
}

export enum ReferralsModelsReferralServiceRequestStatus {
  ReferralServiceRequestStatusPending = "pending",
  ReferralServiceRequestStatusAccepted = "accepted",
  ReferralServiceRequestStatusRejected = "rejected",
  ReferralServiceRequestStatusCompleted = "completed",
  ReferralServiceRequestStatusCancelled = "cancelled",
  ReferralServiceRequestStatusTerminated = "terminated",
}

export enum ReferralsModelsReferralServiceRequestSource {
  ReferralServiceRequestSourceSpecific = "specific",
  ReferralServiceRequestSourcePool = "pool",
}

export interface ReferralsHandlerAdditionalInformationRequestResponse {
  additionalInformation?: string;
  createdAt?: string;
  facilityId?: string;
  id?: string;
  referralId?: string;
  requestedBySub?: string;
  requestedByUsername?: string;
  title?: string;
  updatedAt?: string;
}

export interface ReferralsHandlerErrorResponse {
  error?: string;
  message?: string;
}

export interface ReferralsHandlerPaginatedAdditionalInformationRequestsResponse {
  data?: ReferralsModelsAdditionalInformationRequest[];
  pagination?: ReferralsUtilsPagination;
}

export interface ReferralsHandlerPaginatedReferralHistoryResponse {
  data?: ReferralsModelsReferralHistory[];
  pagination?: ReferralsUtilsPagination;
}

export interface ReferralsHandlerPaginatedServiceOffersResponse {
  data?: ReferralsModelsReferralServiceOffer[];
  pagination?: ReferralsUtilsPagination;
}

export interface ReferralsHandlerReferralListResponse {
  items?: ReferralsModelsReferral[];
  message?: string;
}

export interface ReferralsHandlerReferralResponse {
  acceptedAt?: string;
  acceptedByFacilityCode?: string;
  allowServiceOffers?: boolean;
  attachedProviderFacilityCode?: string;
  attachedProviderOrganizationId?: string;
  attachedServiceId?: string;
  attachedServiceRequestId?: string;
  clinicalSummary?: string;
  createdAt?: string;
  id?: string;
  metadata?: object;
  modeOfPayment?: string;
  notes?: string;
  originFacilityCode?: string;
  patient?: ReferralsModelsPatient;
  priority?: string;
  raisedBySub?: string;
  raisedByUsername?: string;
  reasonForReferral?: string;
  referralCode?: string;
  serviceOfferCounty?: number;
  serviceOfferSubCounty?: string;
  serviceRequests?: ReferralsModelsReferralServiceRequest[];
  serviceType?: string;
  status?: ReferralsModelsReferralStatus;
  targetFacilityCode?: string;
  updatedAt?: string;
}

export interface ReferralsHandlerStatusResponse {
  status?: string;
}

export interface ReferralsModelsAdditionalInformationRequest {
  additionalInformation?: string;
  createdAt?: string;
  facilityId?: string;
  id?: string;
  referralId?: string;
  requestedBySub?: string;
  requestedByUsername?: string;
  title?: string;
  updatedAt?: string;
}

export interface ReferralsModelsPatient {
  additionalNotes?: string;
  allergies?: string;
  createdAt?: string;
  dateOfBirth?: string;
  diagnosis?: string;
  fullName?: string;
  gender?: string;
  id?: string;
  referralId?: string;
  updatedAt?: string;
  vitalSummary?: string;
}

export interface ReferralsModelsReferral {
  acceptedAt?: string;
  acceptedByFacilityCode?: string;
  allowServiceOffers?: boolean;
  attachedProviderFacilityCode?: string;
  attachedProviderOrganizationId?: string;
  attachedServiceId?: string;
  attachedServiceRequestId?: string;
  clinicalSummary?: string;
  createdAt?: string;
  id?: string;
  metadata?: object;
  modeOfPayment?: string;
  notes?: string;
  originFacilityCode?: string;
  patient?: ReferralsModelsPatient;
  priority?: string;
  raisedBySub?: string;
  raisedByUsername?: string;
  reasonForReferral?: string;
  referralCode?: string;
  serviceOfferCounty?: number;
  serviceOfferSubCounty?: string;
  serviceRequests?: ReferralsModelsReferralServiceRequest[];
  serviceType?: string;
  status?: ReferralsModelsReferralStatus;
  targetFacilityCode?: string;
  updatedAt?: string;
}

export interface ReferralsModelsReferralHistory {
  action?: string;
  actorName?: string;
  actorSub?: string;
  createdAt?: string;
  description?: string;
  facilityCode?: string;
  id?: string;
  metadata?: object;
  referralId?: string;
}

export interface ReferralsModelsReferralServiceOffer {
  createdAt?: string;
  id?: string;
  providerFacilityCode?: string;
  providerOrganizationId?: string;
  referralId?: string;
  requestDetails?: string;
  serviceId?: string;
  status?: ReferralsModelsServiceOfferStatus;
  submittedBySub?: string;
  submittedByUsername?: string;
  updatedAt?: string;
}

export interface ReferralsModelsReferralServiceRequest {
  active?: boolean;
  createdAt?: string;
  id?: string;
  lastStatusEventId?: string;
  providerFacilityCode?: string;
  providerOrganizationId?: string;
  referralId?: string;
  serviceId?: string;
  serviceRequestId?: string;
  source?: ReferralsModelsReferralServiceRequestSource;
  status?: ReferralsModelsReferralServiceRequestStatus;
  updatedAt?: string;
}

export interface ReferralsServiceAcceptReferralInput {
  facilityCode: string;
  notes?: string;
}

export interface ReferralsServiceAssignServiceProviderInput {
  neededBy?: string;
  requestDetails?: string;
  requestingOrganizationId: string;
  serviceId: string;
  serviceProviderOrganizationId: string;
}

export interface ReferralsServiceCancelReferralInput {
  reason: string;
}

export interface ReferralsServiceCreateAdditionalInformationRequestInput {
  additionalInformation: string;
  facilityId: string;
  title: string;
}

export interface ReferralsServiceCreateReferralInput {
  allowServiceOffers?: boolean;
  clinicalSummary?: string;
  metadata?: Record<string, any>;
  modeOfPayment: string;
  neededBy?: string;
  notes?: string;
  originFacilityCode?: string;
  patient: ReferralsServicePatientInput;
  priority: string;
  reasonForReferral: string;
  requestDetails?: string;
  requestingOrganizationId?: string;
  serviceId?: string;
  serviceOfferCounty?: number;
  serviceOfferSubCounty?: string;
  serviceProviderOrganizationId?: string;
  serviceType: string;
  targetFacilityCode?: string;
}

export interface ReferralsServicePatientInput {
  additionalNotes?: string;
  allergies?: string;
  dateOfBirth: string;
  diagnosis?: string;
  fullName: string;
  gender: string;
  vitalSummary?: string;
}

export interface ReferralsServicePatientUpdateInput {
  additionalNotes?: string;
  allergies?: string;
  dateOfBirth?: string;
  diagnosis?: string;
  fullName?: string;
  gender?: string;
  vitalSummary?: string;
}

export interface ReferralsServiceRejectDirectReferralInput {
  facilityCode: string;
  reason: string;
}

export interface ReferralsServiceSubmitServiceOfferInput {
  organizationId: string;
  requestDetails?: string;
  serviceId: string;
}

export interface ReferralsServiceUpdateReferralInput {
  clinicalSummary?: string;
  modeOfPayment?: string;
  notes?: string;
  patient?: ReferralsServicePatientUpdateInput;
  priority?: string;
  reasonForReferral?: string;
  serviceOfferCounty?: number;
  serviceOfferSubCounty?: string;
  serviceType?: string;
}

export interface ReferralsUtilsPagination {
  pageOffset?: number;
  pageSize?: number;
  total?: number;
}
