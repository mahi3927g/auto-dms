-- CreateEnum
CREATE TYPE "WorkflowNodeType" AS ENUM ('TRIGGER', 'ACTION', 'CONDITION', 'MESSAGE', 'INPUT', 'TAG');

-- CreateEnum
CREATE TYPE "TriggerType" AS ENUM ('COMMENT', 'DM');

-- CreateEnum
CREATE TYPE "ActionType" AS ENUM ('SEND_DM', 'PUBLIC_REPLY', 'LIKE_COMMENT', 'APPLY_TAG', 'REQUEST_EMAIL');

-- CreateEnum
CREATE TYPE "ConditionType" AS ENUM ('IS_FOLLOWING', 'HAS_TAG');

-- CreateEnum
CREATE TYPE "MessageButtonType" AS ENUM ('QUICK_REPLY', 'URL');

-- AlterTable
ALTER TABLE "Campaign" ADD COLUMN     "publicReplyEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "publicReplyMessage" TEXT,
ADD COLUMN     "requireFollow" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "workflowEnabled" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "Lead" ADD COLUMN     "email" TEXT,
ADD COLUMN     "isFollower" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "selectedOptions" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- CreateTable
CREATE TABLE "InstagramMedia" (
    "id" TEXT NOT NULL,
    "instagramAccountId" TEXT NOT NULL,
    "mediaId" TEXT NOT NULL,
    "caption" TEXT,
    "mediaType" TEXT NOT NULL,
    "mediaUrl" TEXT,
    "thumbnailUrl" TEXT,
    "permalink" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InstagramMedia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WorkflowNode" (
    "id" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "type" "WorkflowNodeType" NOT NULL,
    "triggerType" "TriggerType",
    "actionType" "ActionType",
    "conditionType" "ConditionType",
    "title" TEXT NOT NULL,
    "body" TEXT,
    "positionX" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "positionY" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "nextNodeId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WorkflowNode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WorkflowButton" (
    "id" TEXT NOT NULL,
    "workflowNodeId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "type" "MessageButtonType" NOT NULL,
    "value" TEXT,
    "nextNodeId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WorkflowButton_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "InstagramMedia_instagramAccountId_mediaId_key" ON "InstagramMedia"("instagramAccountId", "mediaId");

-- AddForeignKey
ALTER TABLE "InstagramMedia" ADD CONSTRAINT "InstagramMedia_instagramAccountId_fkey" FOREIGN KEY ("instagramAccountId") REFERENCES "InstagramAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkflowNode" ADD CONSTRAINT "WorkflowNode_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkflowButton" ADD CONSTRAINT "WorkflowButton_workflowNodeId_fkey" FOREIGN KEY ("workflowNodeId") REFERENCES "WorkflowNode"("id") ON DELETE CASCADE ON UPDATE CASCADE;
