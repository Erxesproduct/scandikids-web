export type DeliveryZoneId = 'ub-standard' | 'countryside-post' | 'pickup-zaisan';

export interface DeliveryZone {
  id: DeliveryZoneId;
  name: string;
  eta: string;
  feeMnt: number;
  description: string;
}

export const UB_STANDARD_FEE_MNT = 6000;
export const COUNTRYSIDE_POST_FEE_MNT = 8000;

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ub-standard',
    name: 'Улаанбаатар — Үндсэн хүргэлт',
    eta: '24–48 цагийн дотор',
    feeMnt: UB_STANDARD_FEE_MNT,
    description: 'Захиалга баталгаажсанаас хойш Улаанбаатар хот дотор 24–48 цагийн дотор хүргэгдэнэ.',
  },
  {
    id: 'countryside-post',
    name: 'Орон нутаг — Монгол шуудан хүргэлт',
    eta: 'Ажлын 2–4 өдөрт',
    feeMnt: COUNTRYSIDE_POST_FEE_MNT,
    description:
      'Орон нутгийн захиалгыг Монгол шуудангийн хүргэлтээр ажлын 2–4 өдөрт багтаан хүргэнэ.',
  },
  {
    id: 'pickup-zaisan',
    name: 'Өөрөө очиж авах (Зайсан дэлгүүр)',
    eta: 'Өдөр бүр 10:00–20:00',
    feeMnt: 0,
    description:
      'Улаанбаатар хот 17024, Зайсан · 9952-7484 утсаар холбогдон захиалгаа авна.',
  },
];

export type OrderStatusId =
  | 'created'
  | 'paid'
  | 'packing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusStep {
  id: OrderStatusId;
  label: string;
  description: string;
}

export const ORDER_STATUS_STEPS: OrderStatusStep[] = [
  {
    id: 'created',
    label: 'Бүртгэгдсэн',
    description: 'Захиалга Scandi Kids системд амжилттай үүслээ',
  },
  {
    id: 'paid',
    label: 'Төлбөр төлөгдсөн',
    description: 'QPay төлбөр болон eBarimt баталгаажлаа',
  },
  {
    id: 'packing',
    label: 'Бэлтгэж байна',
    description: 'Зайсан дэлгүүрээс шалгаж эко уутанд савлаж байна',
  },
  {
    id: 'out_for_delivery',
    label: 'Хүргэлтэнд гарсан',
    description: 'Хүргэлтийн ажилтан эсвэл Монгол шууданд хүлээлгэн өглөө',
  },
  {
    id: 'delivered',
    label: 'Хүлээлгэн өгсөн',
    description: 'Захиалга амжилттай хүргэгдлээ',
  },
];

export function calculateDeliveryFee(zoneId: DeliveryZoneId): number {
  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId);
  if (!zone) return UB_STANDARD_FEE_MNT;
  return zone.feeMnt;
}
