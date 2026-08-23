import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model FileAttachment
 *
 */
export type FileAttachmentModel = runtime.Types.Result.DefaultSelection<Prisma.$FileAttachmentPayload>;
export type AggregateFileAttachment = {
    _count: FileAttachmentCountAggregateOutputType | null;
    _avg: FileAttachmentAvgAggregateOutputType | null;
    _sum: FileAttachmentSumAggregateOutputType | null;
    _min: FileAttachmentMinAggregateOutputType | null;
    _max: FileAttachmentMaxAggregateOutputType | null;
};
export type FileAttachmentAvgAggregateOutputType = {
    sizeBytes: number | null;
};
export type FileAttachmentSumAggregateOutputType = {
    sizeBytes: number | null;
};
export type FileAttachmentMinAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    fileName: string | null;
    originalName: string | null;
    mimeType: string | null;
    sizeBytes: number | null;
    url: string | null;
    storageKey: string | null;
    entityType: string | null;
    entityId: string | null;
    uploadedById: string | null;
    createdAt: Date | null;
    deletedAt: Date | null;
};
export type FileAttachmentMaxAggregateOutputType = {
    id: string | null;
    tenantId: string | null;
    fileName: string | null;
    originalName: string | null;
    mimeType: string | null;
    sizeBytes: number | null;
    url: string | null;
    storageKey: string | null;
    entityType: string | null;
    entityId: string | null;
    uploadedById: string | null;
    createdAt: Date | null;
    deletedAt: Date | null;
};
export type FileAttachmentCountAggregateOutputType = {
    id: number;
    tenantId: number;
    fileName: number;
    originalName: number;
    mimeType: number;
    sizeBytes: number;
    url: number;
    storageKey: number;
    entityType: number;
    entityId: number;
    uploadedById: number;
    createdAt: number;
    deletedAt: number;
    _all: number;
};
export type FileAttachmentAvgAggregateInputType = {
    sizeBytes?: true;
};
export type FileAttachmentSumAggregateInputType = {
    sizeBytes?: true;
};
export type FileAttachmentMinAggregateInputType = {
    id?: true;
    tenantId?: true;
    fileName?: true;
    originalName?: true;
    mimeType?: true;
    sizeBytes?: true;
    url?: true;
    storageKey?: true;
    entityType?: true;
    entityId?: true;
    uploadedById?: true;
    createdAt?: true;
    deletedAt?: true;
};
export type FileAttachmentMaxAggregateInputType = {
    id?: true;
    tenantId?: true;
    fileName?: true;
    originalName?: true;
    mimeType?: true;
    sizeBytes?: true;
    url?: true;
    storageKey?: true;
    entityType?: true;
    entityId?: true;
    uploadedById?: true;
    createdAt?: true;
    deletedAt?: true;
};
export type FileAttachmentCountAggregateInputType = {
    id?: true;
    tenantId?: true;
    fileName?: true;
    originalName?: true;
    mimeType?: true;
    sizeBytes?: true;
    url?: true;
    storageKey?: true;
    entityType?: true;
    entityId?: true;
    uploadedById?: true;
    createdAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type FileAttachmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which FileAttachment to aggregate.
     */
    where?: Prisma.FileAttachmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of FileAttachments to fetch.
     */
    orderBy?: Prisma.FileAttachmentOrderByWithRelationInput | Prisma.FileAttachmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.FileAttachmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` FileAttachments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` FileAttachments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned FileAttachments
    **/
    _count?: true | FileAttachmentCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: FileAttachmentAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: FileAttachmentSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: FileAttachmentMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: FileAttachmentMaxAggregateInputType;
};
export type GetFileAttachmentAggregateType<T extends FileAttachmentAggregateArgs> = {
    [P in keyof T & keyof AggregateFileAttachment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFileAttachment[P]> : Prisma.GetScalarType<T[P], AggregateFileAttachment[P]>;
};
export type FileAttachmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FileAttachmentWhereInput;
    orderBy?: Prisma.FileAttachmentOrderByWithAggregationInput | Prisma.FileAttachmentOrderByWithAggregationInput[];
    by: Prisma.FileAttachmentScalarFieldEnum[] | Prisma.FileAttachmentScalarFieldEnum;
    having?: Prisma.FileAttachmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FileAttachmentCountAggregateInputType | true;
    _avg?: FileAttachmentAvgAggregateInputType;
    _sum?: FileAttachmentSumAggregateInputType;
    _min?: FileAttachmentMinAggregateInputType;
    _max?: FileAttachmentMaxAggregateInputType;
};
export type FileAttachmentGroupByOutputType = {
    id: string;
    tenantId: string;
    fileName: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    url: string;
    storageKey: string | null;
    entityType: string | null;
    entityId: string | null;
    uploadedById: string | null;
    createdAt: Date;
    deletedAt: Date | null;
    _count: FileAttachmentCountAggregateOutputType | null;
    _avg: FileAttachmentAvgAggregateOutputType | null;
    _sum: FileAttachmentSumAggregateOutputType | null;
    _min: FileAttachmentMinAggregateOutputType | null;
    _max: FileAttachmentMaxAggregateOutputType | null;
};
export type GetFileAttachmentGroupByPayload<T extends FileAttachmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FileAttachmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FileAttachmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FileAttachmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FileAttachmentGroupByOutputType[P]>;
}>>;
export type FileAttachmentWhereInput = {
    AND?: Prisma.FileAttachmentWhereInput | Prisma.FileAttachmentWhereInput[];
    OR?: Prisma.FileAttachmentWhereInput[];
    NOT?: Prisma.FileAttachmentWhereInput | Prisma.FileAttachmentWhereInput[];
    id?: Prisma.StringFilter<"FileAttachment"> | string;
    tenantId?: Prisma.StringFilter<"FileAttachment"> | string;
    fileName?: Prisma.StringFilter<"FileAttachment"> | string;
    originalName?: Prisma.StringFilter<"FileAttachment"> | string;
    mimeType?: Prisma.StringFilter<"FileAttachment"> | string;
    sizeBytes?: Prisma.IntFilter<"FileAttachment"> | number;
    url?: Prisma.StringFilter<"FileAttachment"> | string;
    storageKey?: Prisma.StringNullableFilter<"FileAttachment"> | string | null;
    entityType?: Prisma.StringNullableFilter<"FileAttachment"> | string | null;
    entityId?: Prisma.StringNullableFilter<"FileAttachment"> | string | null;
    uploadedById?: Prisma.StringNullableFilter<"FileAttachment"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"FileAttachment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"FileAttachment"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    uploadedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
};
export type FileAttachmentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    fileName?: Prisma.SortOrder;
    originalName?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    sizeBytes?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    storageKey?: Prisma.SortOrderInput | Prisma.SortOrder;
    entityType?: Prisma.SortOrderInput | Prisma.SortOrder;
    entityId?: Prisma.SortOrderInput | Prisma.SortOrder;
    uploadedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    tenant?: Prisma.TenantOrderByWithRelationInput;
    uploadedBy?: Prisma.UserOrderByWithRelationInput;
    _relevance?: Prisma.FileAttachmentOrderByRelevanceInput;
};
export type FileAttachmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.FileAttachmentWhereInput | Prisma.FileAttachmentWhereInput[];
    OR?: Prisma.FileAttachmentWhereInput[];
    NOT?: Prisma.FileAttachmentWhereInput | Prisma.FileAttachmentWhereInput[];
    tenantId?: Prisma.StringFilter<"FileAttachment"> | string;
    fileName?: Prisma.StringFilter<"FileAttachment"> | string;
    originalName?: Prisma.StringFilter<"FileAttachment"> | string;
    mimeType?: Prisma.StringFilter<"FileAttachment"> | string;
    sizeBytes?: Prisma.IntFilter<"FileAttachment"> | number;
    url?: Prisma.StringFilter<"FileAttachment"> | string;
    storageKey?: Prisma.StringNullableFilter<"FileAttachment"> | string | null;
    entityType?: Prisma.StringNullableFilter<"FileAttachment"> | string | null;
    entityId?: Prisma.StringNullableFilter<"FileAttachment"> | string | null;
    uploadedById?: Prisma.StringNullableFilter<"FileAttachment"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"FileAttachment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"FileAttachment"> | Date | string | null;
    tenant?: Prisma.XOR<Prisma.TenantScalarRelationFilter, Prisma.TenantWhereInput>;
    uploadedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
}, "id">;
export type FileAttachmentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    fileName?: Prisma.SortOrder;
    originalName?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    sizeBytes?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    storageKey?: Prisma.SortOrderInput | Prisma.SortOrder;
    entityType?: Prisma.SortOrderInput | Prisma.SortOrder;
    entityId?: Prisma.SortOrderInput | Prisma.SortOrder;
    uploadedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.FileAttachmentCountOrderByAggregateInput;
    _avg?: Prisma.FileAttachmentAvgOrderByAggregateInput;
    _max?: Prisma.FileAttachmentMaxOrderByAggregateInput;
    _min?: Prisma.FileAttachmentMinOrderByAggregateInput;
    _sum?: Prisma.FileAttachmentSumOrderByAggregateInput;
};
export type FileAttachmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.FileAttachmentScalarWhereWithAggregatesInput | Prisma.FileAttachmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.FileAttachmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FileAttachmentScalarWhereWithAggregatesInput | Prisma.FileAttachmentScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"FileAttachment"> | string;
    tenantId?: Prisma.StringWithAggregatesFilter<"FileAttachment"> | string;
    fileName?: Prisma.StringWithAggregatesFilter<"FileAttachment"> | string;
    originalName?: Prisma.StringWithAggregatesFilter<"FileAttachment"> | string;
    mimeType?: Prisma.StringWithAggregatesFilter<"FileAttachment"> | string;
    sizeBytes?: Prisma.IntWithAggregatesFilter<"FileAttachment"> | number;
    url?: Prisma.StringWithAggregatesFilter<"FileAttachment"> | string;
    storageKey?: Prisma.StringNullableWithAggregatesFilter<"FileAttachment"> | string | null;
    entityType?: Prisma.StringNullableWithAggregatesFilter<"FileAttachment"> | string | null;
    entityId?: Prisma.StringNullableWithAggregatesFilter<"FileAttachment"> | string | null;
    uploadedById?: Prisma.StringNullableWithAggregatesFilter<"FileAttachment"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"FileAttachment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"FileAttachment"> | Date | string | null;
};
export type FileAttachmentCreateInput = {
    id?: string;
    fileName: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    url: string;
    storageKey?: string | null;
    entityType?: string | null;
    entityId?: string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutFilesInput;
    uploadedBy?: Prisma.UserCreateNestedOneWithoutUploadedFilesInput;
};
export type FileAttachmentUncheckedCreateInput = {
    id?: string;
    tenantId: string;
    fileName: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    url: string;
    storageKey?: string | null;
    entityType?: string | null;
    entityId?: string | null;
    uploadedById?: string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type FileAttachmentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fileName?: Prisma.StringFieldUpdateOperationsInput | string;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutFilesNestedInput;
    uploadedBy?: Prisma.UserUpdateOneWithoutUploadedFilesNestedInput;
};
export type FileAttachmentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    fileName?: Prisma.StringFieldUpdateOperationsInput | string;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FileAttachmentCreateManyInput = {
    id?: string;
    tenantId: string;
    fileName: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    url: string;
    storageKey?: string | null;
    entityType?: string | null;
    entityId?: string | null;
    uploadedById?: string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type FileAttachmentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fileName?: Prisma.StringFieldUpdateOperationsInput | string;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FileAttachmentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    fileName?: Prisma.StringFieldUpdateOperationsInput | string;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FileAttachmentListRelationFilter = {
    every?: Prisma.FileAttachmentWhereInput;
    some?: Prisma.FileAttachmentWhereInput;
    none?: Prisma.FileAttachmentWhereInput;
};
export type FileAttachmentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type FileAttachmentOrderByRelevanceInput = {
    fields: Prisma.FileAttachmentOrderByRelevanceFieldEnum | Prisma.FileAttachmentOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type FileAttachmentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    fileName?: Prisma.SortOrder;
    originalName?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    sizeBytes?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    storageKey?: Prisma.SortOrder;
    entityType?: Prisma.SortOrder;
    entityId?: Prisma.SortOrder;
    uploadedById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type FileAttachmentAvgOrderByAggregateInput = {
    sizeBytes?: Prisma.SortOrder;
};
export type FileAttachmentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    fileName?: Prisma.SortOrder;
    originalName?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    sizeBytes?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    storageKey?: Prisma.SortOrder;
    entityType?: Prisma.SortOrder;
    entityId?: Prisma.SortOrder;
    uploadedById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type FileAttachmentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tenantId?: Prisma.SortOrder;
    fileName?: Prisma.SortOrder;
    originalName?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    sizeBytes?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    storageKey?: Prisma.SortOrder;
    entityType?: Prisma.SortOrder;
    entityId?: Prisma.SortOrder;
    uploadedById?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type FileAttachmentSumOrderByAggregateInput = {
    sizeBytes?: Prisma.SortOrder;
};
export type FileAttachmentCreateNestedManyWithoutUploadedByInput = {
    create?: Prisma.XOR<Prisma.FileAttachmentCreateWithoutUploadedByInput, Prisma.FileAttachmentUncheckedCreateWithoutUploadedByInput> | Prisma.FileAttachmentCreateWithoutUploadedByInput[] | Prisma.FileAttachmentUncheckedCreateWithoutUploadedByInput[];
    connectOrCreate?: Prisma.FileAttachmentCreateOrConnectWithoutUploadedByInput | Prisma.FileAttachmentCreateOrConnectWithoutUploadedByInput[];
    createMany?: Prisma.FileAttachmentCreateManyUploadedByInputEnvelope;
    connect?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
};
export type FileAttachmentUncheckedCreateNestedManyWithoutUploadedByInput = {
    create?: Prisma.XOR<Prisma.FileAttachmentCreateWithoutUploadedByInput, Prisma.FileAttachmentUncheckedCreateWithoutUploadedByInput> | Prisma.FileAttachmentCreateWithoutUploadedByInput[] | Prisma.FileAttachmentUncheckedCreateWithoutUploadedByInput[];
    connectOrCreate?: Prisma.FileAttachmentCreateOrConnectWithoutUploadedByInput | Prisma.FileAttachmentCreateOrConnectWithoutUploadedByInput[];
    createMany?: Prisma.FileAttachmentCreateManyUploadedByInputEnvelope;
    connect?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
};
export type FileAttachmentUpdateManyWithoutUploadedByNestedInput = {
    create?: Prisma.XOR<Prisma.FileAttachmentCreateWithoutUploadedByInput, Prisma.FileAttachmentUncheckedCreateWithoutUploadedByInput> | Prisma.FileAttachmentCreateWithoutUploadedByInput[] | Prisma.FileAttachmentUncheckedCreateWithoutUploadedByInput[];
    connectOrCreate?: Prisma.FileAttachmentCreateOrConnectWithoutUploadedByInput | Prisma.FileAttachmentCreateOrConnectWithoutUploadedByInput[];
    upsert?: Prisma.FileAttachmentUpsertWithWhereUniqueWithoutUploadedByInput | Prisma.FileAttachmentUpsertWithWhereUniqueWithoutUploadedByInput[];
    createMany?: Prisma.FileAttachmentCreateManyUploadedByInputEnvelope;
    set?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    disconnect?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    delete?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    connect?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    update?: Prisma.FileAttachmentUpdateWithWhereUniqueWithoutUploadedByInput | Prisma.FileAttachmentUpdateWithWhereUniqueWithoutUploadedByInput[];
    updateMany?: Prisma.FileAttachmentUpdateManyWithWhereWithoutUploadedByInput | Prisma.FileAttachmentUpdateManyWithWhereWithoutUploadedByInput[];
    deleteMany?: Prisma.FileAttachmentScalarWhereInput | Prisma.FileAttachmentScalarWhereInput[];
};
export type FileAttachmentUncheckedUpdateManyWithoutUploadedByNestedInput = {
    create?: Prisma.XOR<Prisma.FileAttachmentCreateWithoutUploadedByInput, Prisma.FileAttachmentUncheckedCreateWithoutUploadedByInput> | Prisma.FileAttachmentCreateWithoutUploadedByInput[] | Prisma.FileAttachmentUncheckedCreateWithoutUploadedByInput[];
    connectOrCreate?: Prisma.FileAttachmentCreateOrConnectWithoutUploadedByInput | Prisma.FileAttachmentCreateOrConnectWithoutUploadedByInput[];
    upsert?: Prisma.FileAttachmentUpsertWithWhereUniqueWithoutUploadedByInput | Prisma.FileAttachmentUpsertWithWhereUniqueWithoutUploadedByInput[];
    createMany?: Prisma.FileAttachmentCreateManyUploadedByInputEnvelope;
    set?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    disconnect?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    delete?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    connect?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    update?: Prisma.FileAttachmentUpdateWithWhereUniqueWithoutUploadedByInput | Prisma.FileAttachmentUpdateWithWhereUniqueWithoutUploadedByInput[];
    updateMany?: Prisma.FileAttachmentUpdateManyWithWhereWithoutUploadedByInput | Prisma.FileAttachmentUpdateManyWithWhereWithoutUploadedByInput[];
    deleteMany?: Prisma.FileAttachmentScalarWhereInput | Prisma.FileAttachmentScalarWhereInput[];
};
export type FileAttachmentCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.FileAttachmentCreateWithoutTenantInput, Prisma.FileAttachmentUncheckedCreateWithoutTenantInput> | Prisma.FileAttachmentCreateWithoutTenantInput[] | Prisma.FileAttachmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.FileAttachmentCreateOrConnectWithoutTenantInput | Prisma.FileAttachmentCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.FileAttachmentCreateManyTenantInputEnvelope;
    connect?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
};
export type FileAttachmentUncheckedCreateNestedManyWithoutTenantInput = {
    create?: Prisma.XOR<Prisma.FileAttachmentCreateWithoutTenantInput, Prisma.FileAttachmentUncheckedCreateWithoutTenantInput> | Prisma.FileAttachmentCreateWithoutTenantInput[] | Prisma.FileAttachmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.FileAttachmentCreateOrConnectWithoutTenantInput | Prisma.FileAttachmentCreateOrConnectWithoutTenantInput[];
    createMany?: Prisma.FileAttachmentCreateManyTenantInputEnvelope;
    connect?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
};
export type FileAttachmentUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.FileAttachmentCreateWithoutTenantInput, Prisma.FileAttachmentUncheckedCreateWithoutTenantInput> | Prisma.FileAttachmentCreateWithoutTenantInput[] | Prisma.FileAttachmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.FileAttachmentCreateOrConnectWithoutTenantInput | Prisma.FileAttachmentCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.FileAttachmentUpsertWithWhereUniqueWithoutTenantInput | Prisma.FileAttachmentUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.FileAttachmentCreateManyTenantInputEnvelope;
    set?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    disconnect?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    delete?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    connect?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    update?: Prisma.FileAttachmentUpdateWithWhereUniqueWithoutTenantInput | Prisma.FileAttachmentUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.FileAttachmentUpdateManyWithWhereWithoutTenantInput | Prisma.FileAttachmentUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.FileAttachmentScalarWhereInput | Prisma.FileAttachmentScalarWhereInput[];
};
export type FileAttachmentUncheckedUpdateManyWithoutTenantNestedInput = {
    create?: Prisma.XOR<Prisma.FileAttachmentCreateWithoutTenantInput, Prisma.FileAttachmentUncheckedCreateWithoutTenantInput> | Prisma.FileAttachmentCreateWithoutTenantInput[] | Prisma.FileAttachmentUncheckedCreateWithoutTenantInput[];
    connectOrCreate?: Prisma.FileAttachmentCreateOrConnectWithoutTenantInput | Prisma.FileAttachmentCreateOrConnectWithoutTenantInput[];
    upsert?: Prisma.FileAttachmentUpsertWithWhereUniqueWithoutTenantInput | Prisma.FileAttachmentUpsertWithWhereUniqueWithoutTenantInput[];
    createMany?: Prisma.FileAttachmentCreateManyTenantInputEnvelope;
    set?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    disconnect?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    delete?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    connect?: Prisma.FileAttachmentWhereUniqueInput | Prisma.FileAttachmentWhereUniqueInput[];
    update?: Prisma.FileAttachmentUpdateWithWhereUniqueWithoutTenantInput | Prisma.FileAttachmentUpdateWithWhereUniqueWithoutTenantInput[];
    updateMany?: Prisma.FileAttachmentUpdateManyWithWhereWithoutTenantInput | Prisma.FileAttachmentUpdateManyWithWhereWithoutTenantInput[];
    deleteMany?: Prisma.FileAttachmentScalarWhereInput | Prisma.FileAttachmentScalarWhereInput[];
};
export type FileAttachmentCreateWithoutUploadedByInput = {
    id?: string;
    fileName: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    url: string;
    storageKey?: string | null;
    entityType?: string | null;
    entityId?: string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    tenant: Prisma.TenantCreateNestedOneWithoutFilesInput;
};
export type FileAttachmentUncheckedCreateWithoutUploadedByInput = {
    id?: string;
    tenantId: string;
    fileName: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    url: string;
    storageKey?: string | null;
    entityType?: string | null;
    entityId?: string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type FileAttachmentCreateOrConnectWithoutUploadedByInput = {
    where: Prisma.FileAttachmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.FileAttachmentCreateWithoutUploadedByInput, Prisma.FileAttachmentUncheckedCreateWithoutUploadedByInput>;
};
export type FileAttachmentCreateManyUploadedByInputEnvelope = {
    data: Prisma.FileAttachmentCreateManyUploadedByInput | Prisma.FileAttachmentCreateManyUploadedByInput[];
    skipDuplicates?: boolean;
};
export type FileAttachmentUpsertWithWhereUniqueWithoutUploadedByInput = {
    where: Prisma.FileAttachmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.FileAttachmentUpdateWithoutUploadedByInput, Prisma.FileAttachmentUncheckedUpdateWithoutUploadedByInput>;
    create: Prisma.XOR<Prisma.FileAttachmentCreateWithoutUploadedByInput, Prisma.FileAttachmentUncheckedCreateWithoutUploadedByInput>;
};
export type FileAttachmentUpdateWithWhereUniqueWithoutUploadedByInput = {
    where: Prisma.FileAttachmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.FileAttachmentUpdateWithoutUploadedByInput, Prisma.FileAttachmentUncheckedUpdateWithoutUploadedByInput>;
};
export type FileAttachmentUpdateManyWithWhereWithoutUploadedByInput = {
    where: Prisma.FileAttachmentScalarWhereInput;
    data: Prisma.XOR<Prisma.FileAttachmentUpdateManyMutationInput, Prisma.FileAttachmentUncheckedUpdateManyWithoutUploadedByInput>;
};
export type FileAttachmentScalarWhereInput = {
    AND?: Prisma.FileAttachmentScalarWhereInput | Prisma.FileAttachmentScalarWhereInput[];
    OR?: Prisma.FileAttachmentScalarWhereInput[];
    NOT?: Prisma.FileAttachmentScalarWhereInput | Prisma.FileAttachmentScalarWhereInput[];
    id?: Prisma.StringFilter<"FileAttachment"> | string;
    tenantId?: Prisma.StringFilter<"FileAttachment"> | string;
    fileName?: Prisma.StringFilter<"FileAttachment"> | string;
    originalName?: Prisma.StringFilter<"FileAttachment"> | string;
    mimeType?: Prisma.StringFilter<"FileAttachment"> | string;
    sizeBytes?: Prisma.IntFilter<"FileAttachment"> | number;
    url?: Prisma.StringFilter<"FileAttachment"> | string;
    storageKey?: Prisma.StringNullableFilter<"FileAttachment"> | string | null;
    entityType?: Prisma.StringNullableFilter<"FileAttachment"> | string | null;
    entityId?: Prisma.StringNullableFilter<"FileAttachment"> | string | null;
    uploadedById?: Prisma.StringNullableFilter<"FileAttachment"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"FileAttachment"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"FileAttachment"> | Date | string | null;
};
export type FileAttachmentCreateWithoutTenantInput = {
    id?: string;
    fileName: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    url: string;
    storageKey?: string | null;
    entityType?: string | null;
    entityId?: string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
    uploadedBy?: Prisma.UserCreateNestedOneWithoutUploadedFilesInput;
};
export type FileAttachmentUncheckedCreateWithoutTenantInput = {
    id?: string;
    fileName: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    url: string;
    storageKey?: string | null;
    entityType?: string | null;
    entityId?: string | null;
    uploadedById?: string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type FileAttachmentCreateOrConnectWithoutTenantInput = {
    where: Prisma.FileAttachmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.FileAttachmentCreateWithoutTenantInput, Prisma.FileAttachmentUncheckedCreateWithoutTenantInput>;
};
export type FileAttachmentCreateManyTenantInputEnvelope = {
    data: Prisma.FileAttachmentCreateManyTenantInput | Prisma.FileAttachmentCreateManyTenantInput[];
    skipDuplicates?: boolean;
};
export type FileAttachmentUpsertWithWhereUniqueWithoutTenantInput = {
    where: Prisma.FileAttachmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.FileAttachmentUpdateWithoutTenantInput, Prisma.FileAttachmentUncheckedUpdateWithoutTenantInput>;
    create: Prisma.XOR<Prisma.FileAttachmentCreateWithoutTenantInput, Prisma.FileAttachmentUncheckedCreateWithoutTenantInput>;
};
export type FileAttachmentUpdateWithWhereUniqueWithoutTenantInput = {
    where: Prisma.FileAttachmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.FileAttachmentUpdateWithoutTenantInput, Prisma.FileAttachmentUncheckedUpdateWithoutTenantInput>;
};
export type FileAttachmentUpdateManyWithWhereWithoutTenantInput = {
    where: Prisma.FileAttachmentScalarWhereInput;
    data: Prisma.XOR<Prisma.FileAttachmentUpdateManyMutationInput, Prisma.FileAttachmentUncheckedUpdateManyWithoutTenantInput>;
};
export type FileAttachmentCreateManyUploadedByInput = {
    id?: string;
    tenantId: string;
    fileName: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    url: string;
    storageKey?: string | null;
    entityType?: string | null;
    entityId?: string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type FileAttachmentUpdateWithoutUploadedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fileName?: Prisma.StringFieldUpdateOperationsInput | string;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    tenant?: Prisma.TenantUpdateOneRequiredWithoutFilesNestedInput;
};
export type FileAttachmentUncheckedUpdateWithoutUploadedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    fileName?: Prisma.StringFieldUpdateOperationsInput | string;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FileAttachmentUncheckedUpdateManyWithoutUploadedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tenantId?: Prisma.StringFieldUpdateOperationsInput | string;
    fileName?: Prisma.StringFieldUpdateOperationsInput | string;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FileAttachmentCreateManyTenantInput = {
    id?: string;
    fileName: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    url: string;
    storageKey?: string | null;
    entityType?: string | null;
    entityId?: string | null;
    uploadedById?: string | null;
    createdAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type FileAttachmentUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fileName?: Prisma.StringFieldUpdateOperationsInput | string;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    uploadedBy?: Prisma.UserUpdateOneWithoutUploadedFilesNestedInput;
};
export type FileAttachmentUncheckedUpdateWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fileName?: Prisma.StringFieldUpdateOperationsInput | string;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FileAttachmentUncheckedUpdateManyWithoutTenantInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fileName?: Prisma.StringFieldUpdateOperationsInput | string;
    originalName?: Prisma.StringFieldUpdateOperationsInput | string;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    storageKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    entityId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedById?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FileAttachmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tenantId?: boolean;
    fileName?: boolean;
    originalName?: boolean;
    mimeType?: boolean;
    sizeBytes?: boolean;
    url?: boolean;
    storageKey?: boolean;
    entityType?: boolean;
    entityId?: boolean;
    uploadedById?: boolean;
    createdAt?: boolean;
    deletedAt?: boolean;
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    uploadedBy?: boolean | Prisma.FileAttachment$uploadedByArgs<ExtArgs>;
}, ExtArgs["result"]["fileAttachment"]>;
export type FileAttachmentSelectScalar = {
    id?: boolean;
    tenantId?: boolean;
    fileName?: boolean;
    originalName?: boolean;
    mimeType?: boolean;
    sizeBytes?: boolean;
    url?: boolean;
    storageKey?: boolean;
    entityType?: boolean;
    entityId?: boolean;
    uploadedById?: boolean;
    createdAt?: boolean;
    deletedAt?: boolean;
};
export type FileAttachmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tenantId" | "fileName" | "originalName" | "mimeType" | "sizeBytes" | "url" | "storageKey" | "entityType" | "entityId" | "uploadedById" | "createdAt" | "deletedAt", ExtArgs["result"]["fileAttachment"]>;
export type FileAttachmentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tenant?: boolean | Prisma.TenantDefaultArgs<ExtArgs>;
    uploadedBy?: boolean | Prisma.FileAttachment$uploadedByArgs<ExtArgs>;
};
export type $FileAttachmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FileAttachment";
    objects: {
        tenant: Prisma.$TenantPayload<ExtArgs>;
        uploadedBy: Prisma.$UserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tenantId: string;
        fileName: string;
        originalName: string;
        mimeType: string;
        sizeBytes: number;
        url: string;
        storageKey: string | null;
        entityType: string | null;
        entityId: string | null;
        uploadedById: string | null;
        createdAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["fileAttachment"]>;
    composites: {};
};
export type FileAttachmentGetPayload<S extends boolean | null | undefined | FileAttachmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FileAttachmentPayload, S>;
export type FileAttachmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FileAttachmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FileAttachmentCountAggregateInputType | true;
};
export interface FileAttachmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FileAttachment'];
        meta: {
            name: 'FileAttachment';
        };
    };
    /**
     * Find zero or one FileAttachment that matches the filter.
     * @param {FileAttachmentFindUniqueArgs} args - Arguments to find a FileAttachment
     * @example
     * // Get one FileAttachment
     * const fileAttachment = await prisma.fileAttachment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FileAttachmentFindUniqueArgs>(args: Prisma.SelectSubset<T, FileAttachmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FileAttachmentClient<runtime.Types.Result.GetResult<Prisma.$FileAttachmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one FileAttachment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FileAttachmentFindUniqueOrThrowArgs} args - Arguments to find a FileAttachment
     * @example
     * // Get one FileAttachment
     * const fileAttachment = await prisma.fileAttachment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FileAttachmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FileAttachmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FileAttachmentClient<runtime.Types.Result.GetResult<Prisma.$FileAttachmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first FileAttachment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileAttachmentFindFirstArgs} args - Arguments to find a FileAttachment
     * @example
     * // Get one FileAttachment
     * const fileAttachment = await prisma.fileAttachment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FileAttachmentFindFirstArgs>(args?: Prisma.SelectSubset<T, FileAttachmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__FileAttachmentClient<runtime.Types.Result.GetResult<Prisma.$FileAttachmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first FileAttachment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileAttachmentFindFirstOrThrowArgs} args - Arguments to find a FileAttachment
     * @example
     * // Get one FileAttachment
     * const fileAttachment = await prisma.fileAttachment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FileAttachmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FileAttachmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FileAttachmentClient<runtime.Types.Result.GetResult<Prisma.$FileAttachmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more FileAttachments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileAttachmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FileAttachments
     * const fileAttachments = await prisma.fileAttachment.findMany()
     *
     * // Get first 10 FileAttachments
     * const fileAttachments = await prisma.fileAttachment.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const fileAttachmentWithIdOnly = await prisma.fileAttachment.findMany({ select: { id: true } })
     *
     */
    findMany<T extends FileAttachmentFindManyArgs>(args?: Prisma.SelectSubset<T, FileAttachmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FileAttachmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a FileAttachment.
     * @param {FileAttachmentCreateArgs} args - Arguments to create a FileAttachment.
     * @example
     * // Create one FileAttachment
     * const FileAttachment = await prisma.fileAttachment.create({
     *   data: {
     *     // ... data to create a FileAttachment
     *   }
     * })
     *
     */
    create<T extends FileAttachmentCreateArgs>(args: Prisma.SelectSubset<T, FileAttachmentCreateArgs<ExtArgs>>): Prisma.Prisma__FileAttachmentClient<runtime.Types.Result.GetResult<Prisma.$FileAttachmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many FileAttachments.
     * @param {FileAttachmentCreateManyArgs} args - Arguments to create many FileAttachments.
     * @example
     * // Create many FileAttachments
     * const fileAttachment = await prisma.fileAttachment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends FileAttachmentCreateManyArgs>(args?: Prisma.SelectSubset<T, FileAttachmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a FileAttachment.
     * @param {FileAttachmentDeleteArgs} args - Arguments to delete one FileAttachment.
     * @example
     * // Delete one FileAttachment
     * const FileAttachment = await prisma.fileAttachment.delete({
     *   where: {
     *     // ... filter to delete one FileAttachment
     *   }
     * })
     *
     */
    delete<T extends FileAttachmentDeleteArgs>(args: Prisma.SelectSubset<T, FileAttachmentDeleteArgs<ExtArgs>>): Prisma.Prisma__FileAttachmentClient<runtime.Types.Result.GetResult<Prisma.$FileAttachmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one FileAttachment.
     * @param {FileAttachmentUpdateArgs} args - Arguments to update one FileAttachment.
     * @example
     * // Update one FileAttachment
     * const fileAttachment = await prisma.fileAttachment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends FileAttachmentUpdateArgs>(args: Prisma.SelectSubset<T, FileAttachmentUpdateArgs<ExtArgs>>): Prisma.Prisma__FileAttachmentClient<runtime.Types.Result.GetResult<Prisma.$FileAttachmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more FileAttachments.
     * @param {FileAttachmentDeleteManyArgs} args - Arguments to filter FileAttachments to delete.
     * @example
     * // Delete a few FileAttachments
     * const { count } = await prisma.fileAttachment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends FileAttachmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, FileAttachmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more FileAttachments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileAttachmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FileAttachments
     * const fileAttachment = await prisma.fileAttachment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends FileAttachmentUpdateManyArgs>(args: Prisma.SelectSubset<T, FileAttachmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one FileAttachment.
     * @param {FileAttachmentUpsertArgs} args - Arguments to update or create a FileAttachment.
     * @example
     * // Update or create a FileAttachment
     * const fileAttachment = await prisma.fileAttachment.upsert({
     *   create: {
     *     // ... data to create a FileAttachment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FileAttachment we want to update
     *   }
     * })
     */
    upsert<T extends FileAttachmentUpsertArgs>(args: Prisma.SelectSubset<T, FileAttachmentUpsertArgs<ExtArgs>>): Prisma.Prisma__FileAttachmentClient<runtime.Types.Result.GetResult<Prisma.$FileAttachmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of FileAttachments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileAttachmentCountArgs} args - Arguments to filter FileAttachments to count.
     * @example
     * // Count the number of FileAttachments
     * const count = await prisma.fileAttachment.count({
     *   where: {
     *     // ... the filter for the FileAttachments we want to count
     *   }
     * })
    **/
    count<T extends FileAttachmentCountArgs>(args?: Prisma.Subset<T, FileAttachmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FileAttachmentCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a FileAttachment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileAttachmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FileAttachmentAggregateArgs>(args: Prisma.Subset<T, FileAttachmentAggregateArgs>): Prisma.PrismaPromise<GetFileAttachmentAggregateType<T>>;
    /**
     * Group by FileAttachment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileAttachmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends FileAttachmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FileAttachmentGroupByArgs['orderBy'];
    } : {
        orderBy?: FileAttachmentGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FileAttachmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFileAttachmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the FileAttachment model
     */
    readonly fields: FileAttachmentFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for FileAttachment.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__FileAttachmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tenant<T extends Prisma.TenantDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TenantDefaultArgs<ExtArgs>>): Prisma.Prisma__TenantClient<runtime.Types.Result.GetResult<Prisma.$TenantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    uploadedBy<T extends Prisma.FileAttachment$uploadedByArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FileAttachment$uploadedByArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the FileAttachment model
 */
export interface FileAttachmentFieldRefs {
    readonly id: Prisma.FieldRef<"FileAttachment", 'String'>;
    readonly tenantId: Prisma.FieldRef<"FileAttachment", 'String'>;
    readonly fileName: Prisma.FieldRef<"FileAttachment", 'String'>;
    readonly originalName: Prisma.FieldRef<"FileAttachment", 'String'>;
    readonly mimeType: Prisma.FieldRef<"FileAttachment", 'String'>;
    readonly sizeBytes: Prisma.FieldRef<"FileAttachment", 'Int'>;
    readonly url: Prisma.FieldRef<"FileAttachment", 'String'>;
    readonly storageKey: Prisma.FieldRef<"FileAttachment", 'String'>;
    readonly entityType: Prisma.FieldRef<"FileAttachment", 'String'>;
    readonly entityId: Prisma.FieldRef<"FileAttachment", 'String'>;
    readonly uploadedById: Prisma.FieldRef<"FileAttachment", 'String'>;
    readonly createdAt: Prisma.FieldRef<"FileAttachment", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"FileAttachment", 'DateTime'>;
}
/**
 * FileAttachment findUnique
 */
export type FileAttachmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileAttachment
     */
    select?: Prisma.FileAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the FileAttachment
     */
    omit?: Prisma.FileAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileAttachmentInclude<ExtArgs> | null;
    /**
     * Filter, which FileAttachment to fetch.
     */
    where: Prisma.FileAttachmentWhereUniqueInput;
};
/**
 * FileAttachment findUniqueOrThrow
 */
export type FileAttachmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileAttachment
     */
    select?: Prisma.FileAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the FileAttachment
     */
    omit?: Prisma.FileAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileAttachmentInclude<ExtArgs> | null;
    /**
     * Filter, which FileAttachment to fetch.
     */
    where: Prisma.FileAttachmentWhereUniqueInput;
};
/**
 * FileAttachment findFirst
 */
export type FileAttachmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileAttachment
     */
    select?: Prisma.FileAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the FileAttachment
     */
    omit?: Prisma.FileAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileAttachmentInclude<ExtArgs> | null;
    /**
     * Filter, which FileAttachment to fetch.
     */
    where?: Prisma.FileAttachmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of FileAttachments to fetch.
     */
    orderBy?: Prisma.FileAttachmentOrderByWithRelationInput | Prisma.FileAttachmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for FileAttachments.
     */
    cursor?: Prisma.FileAttachmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` FileAttachments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` FileAttachments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of FileAttachments.
     */
    distinct?: Prisma.FileAttachmentScalarFieldEnum | Prisma.FileAttachmentScalarFieldEnum[];
};
/**
 * FileAttachment findFirstOrThrow
 */
export type FileAttachmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileAttachment
     */
    select?: Prisma.FileAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the FileAttachment
     */
    omit?: Prisma.FileAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileAttachmentInclude<ExtArgs> | null;
    /**
     * Filter, which FileAttachment to fetch.
     */
    where?: Prisma.FileAttachmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of FileAttachments to fetch.
     */
    orderBy?: Prisma.FileAttachmentOrderByWithRelationInput | Prisma.FileAttachmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for FileAttachments.
     */
    cursor?: Prisma.FileAttachmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` FileAttachments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` FileAttachments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of FileAttachments.
     */
    distinct?: Prisma.FileAttachmentScalarFieldEnum | Prisma.FileAttachmentScalarFieldEnum[];
};
/**
 * FileAttachment findMany
 */
export type FileAttachmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileAttachment
     */
    select?: Prisma.FileAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the FileAttachment
     */
    omit?: Prisma.FileAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileAttachmentInclude<ExtArgs> | null;
    /**
     * Filter, which FileAttachments to fetch.
     */
    where?: Prisma.FileAttachmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of FileAttachments to fetch.
     */
    orderBy?: Prisma.FileAttachmentOrderByWithRelationInput | Prisma.FileAttachmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing FileAttachments.
     */
    cursor?: Prisma.FileAttachmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` FileAttachments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` FileAttachments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of FileAttachments.
     */
    distinct?: Prisma.FileAttachmentScalarFieldEnum | Prisma.FileAttachmentScalarFieldEnum[];
};
/**
 * FileAttachment create
 */
export type FileAttachmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileAttachment
     */
    select?: Prisma.FileAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the FileAttachment
     */
    omit?: Prisma.FileAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileAttachmentInclude<ExtArgs> | null;
    /**
     * The data needed to create a FileAttachment.
     */
    data: Prisma.XOR<Prisma.FileAttachmentCreateInput, Prisma.FileAttachmentUncheckedCreateInput>;
};
/**
 * FileAttachment createMany
 */
export type FileAttachmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many FileAttachments.
     */
    data: Prisma.FileAttachmentCreateManyInput | Prisma.FileAttachmentCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * FileAttachment update
 */
export type FileAttachmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileAttachment
     */
    select?: Prisma.FileAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the FileAttachment
     */
    omit?: Prisma.FileAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileAttachmentInclude<ExtArgs> | null;
    /**
     * The data needed to update a FileAttachment.
     */
    data: Prisma.XOR<Prisma.FileAttachmentUpdateInput, Prisma.FileAttachmentUncheckedUpdateInput>;
    /**
     * Choose, which FileAttachment to update.
     */
    where: Prisma.FileAttachmentWhereUniqueInput;
};
/**
 * FileAttachment updateMany
 */
export type FileAttachmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update FileAttachments.
     */
    data: Prisma.XOR<Prisma.FileAttachmentUpdateManyMutationInput, Prisma.FileAttachmentUncheckedUpdateManyInput>;
    /**
     * Filter which FileAttachments to update
     */
    where?: Prisma.FileAttachmentWhereInput;
    /**
     * Limit how many FileAttachments to update.
     */
    limit?: number;
};
/**
 * FileAttachment upsert
 */
export type FileAttachmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileAttachment
     */
    select?: Prisma.FileAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the FileAttachment
     */
    omit?: Prisma.FileAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileAttachmentInclude<ExtArgs> | null;
    /**
     * The filter to search for the FileAttachment to update in case it exists.
     */
    where: Prisma.FileAttachmentWhereUniqueInput;
    /**
     * In case the FileAttachment found by the `where` argument doesn't exist, create a new FileAttachment with this data.
     */
    create: Prisma.XOR<Prisma.FileAttachmentCreateInput, Prisma.FileAttachmentUncheckedCreateInput>;
    /**
     * In case the FileAttachment was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.FileAttachmentUpdateInput, Prisma.FileAttachmentUncheckedUpdateInput>;
};
/**
 * FileAttachment delete
 */
export type FileAttachmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileAttachment
     */
    select?: Prisma.FileAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the FileAttachment
     */
    omit?: Prisma.FileAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileAttachmentInclude<ExtArgs> | null;
    /**
     * Filter which FileAttachment to delete.
     */
    where: Prisma.FileAttachmentWhereUniqueInput;
};
/**
 * FileAttachment deleteMany
 */
export type FileAttachmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which FileAttachments to delete
     */
    where?: Prisma.FileAttachmentWhereInput;
    /**
     * Limit how many FileAttachments to delete.
     */
    limit?: number;
};
/**
 * FileAttachment.uploadedBy
 */
export type FileAttachment$uploadedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
/**
 * FileAttachment without action
 */
export type FileAttachmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileAttachment
     */
    select?: Prisma.FileAttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the FileAttachment
     */
    omit?: Prisma.FileAttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileAttachmentInclude<ExtArgs> | null;
};
//# sourceMappingURL=FileAttachment.d.ts.map