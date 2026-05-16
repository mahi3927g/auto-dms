import { campaignPatchSchema, campaignSchema } from "@instadm/shared";
import { asyncHandler } from "../utils/async-handler.js";
import * as campaignService from "../services/campaign.service.js";

export const list = asyncHandler(async (req, res) => {
  res.json(await campaignService.listCampaigns(req.user!.id));
});

export const create = asyncHandler(async (req, res) => {
  const input = campaignSchema.parse(req.body);
  res.status(201).json(await campaignService.createCampaign(req.user!.id, input));
});

export const update = asyncHandler(async (req, res) => {
  const input = campaignPatchSchema.parse(req.body);
  res.json(await campaignService.updateCampaign(req.user!.id, String(req.params.id), input));
});

export const remove = asyncHandler(async (req, res) => {
  await campaignService.deleteCampaign(req.user!.id, String(req.params.id));
  res.status(204).send();
});
