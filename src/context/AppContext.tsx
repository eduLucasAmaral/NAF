import React, {createContext, useContext, useState} from "react";
import {
    AppUser,
    CommunityEvent,
    QuestionCategory,
    RequesterProfileType,
    ServiceRequest,
    ServiceStatus,
    TrainingMaterial,
    UserRole
} from "../models/Models";

import {MockNafRepository} from "../services/MockNafRepository";

const repository = new MockNafRepository();

export interface AppUiState{

    email:string;
    password:string;

    loggedInRole?:UserRole;

    loggedUserName:string;

    loginError?:string;

    nafQueue:ServiceRequest[];

    requesterHistory:ServiceRequest[];

    trainingMaterials:TrainingMaterial[];

    communityEvents:CommunityEvent[];

    selectedRequestId?:string;

    newRequestProfileType:RequesterProfileType;

    newRequestCategory:QuestionCategory;

    newRequestDescription:string;

}