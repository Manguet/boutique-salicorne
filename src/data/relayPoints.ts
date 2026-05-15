export interface RelayPoint {
  id: string; name: string; address: string;
  city: string; zip: string; distance: string;
  hours: { days: string; times: string }[];
  lat: number; lng: number;
}

export const relayPoints: RelayPoint[] = [
  { id: 'relay-001', name: 'Tabac Presse Central', address: '14 rue de la République',
    city: 'Rochefort', zip: '17300', distance: '0.3 km',
    hours: [{ days: 'Lun–Sam', times: '7h00–20h00' }, { days: 'Dimanche', times: '8h00–13h00' }],
    lat: 45.9404, lng: -0.9583 },
  { id: 'relay-002', name: 'Pharmacie du Port', address: '8 avenue du 11 Novembre',
    city: 'Rochefort', zip: '17300', distance: '0.7 km',
    hours: [{ days: 'Lun–Ven', times: '8h30–19h30' }, { days: 'Samedi', times: '9h00–18h00' }],
    lat: 45.9388, lng: -0.9641 },
  { id: 'relay-003', name: 'Épicerie des Quais', address: '3 quai de la Charente',
    city: 'Rochefort', zip: '17300', distance: '1.1 km',
    hours: [{ days: 'Lun–Dim', times: '8h00–21h00' }],
    lat: 45.9361, lng: -0.9619 },
  { id: 'relay-004', name: 'Librairie Le Phare', address: '22 rue Lestonat',
    city: 'Rochefort', zip: '17300', distance: '1.4 km',
    hours: [{ days: 'Mar–Sam', times: '9h30–19h00' }],
    lat: 45.9422, lng: -0.9556 },
  { id: 'relay-005', name: 'Office Dépôt Vieux-Port', address: '45 cours des Dames',
    city: 'La Rochelle', zip: '17000', distance: '28 km',
    hours: [{ days: 'Lun–Ven', times: '9h00–18h00' }, { days: 'Samedi', times: '9h00–17h00' }],
    lat: 46.1597, lng: -1.1516 },
  { id: 'relay-006', name: 'Tabac Minimes', address: '12 allée des Tamaris',
    city: 'La Rochelle', zip: '17000', distance: '30 km',
    hours: [{ days: 'Lun–Dim', times: '7h30–19h30' }],
    lat: 46.1494, lng: -1.1623 },
  { id: 'relay-007', name: 'Pressing de la Marne', address: '67 avenue Marillac',
    city: 'La Rochelle', zip: '17000', distance: '31 km',
    hours: [{ days: 'Lun–Ven', times: '8h00–19h00' }, { days: 'Samedi', times: '9h00–16h00' }],
    lat: 46.1682, lng: -1.1447 },
  { id: 'relay-008', name: 'Boulangerie Artisane', address: '5 rue du Palais',
    city: 'La Rochelle', zip: '17000', distance: '29 km',
    hours: [{ days: 'Mar–Dim', times: '7h00–13h30' }],
    lat: 46.1603, lng: -1.1527 },
];
