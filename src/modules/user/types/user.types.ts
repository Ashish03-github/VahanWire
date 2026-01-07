export interface ServiceItemData {
    providerName: string;
    price: number;
    iconColor?: string;
};

export type ServiceItemProps = {
    item: ServiceItemData;
    index: string;
    onAccept: () => void;
};