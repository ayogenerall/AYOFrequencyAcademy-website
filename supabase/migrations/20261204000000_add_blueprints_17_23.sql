-- Seven new blueprints (coming soon) and their pack placement
insert into public.products (id, kind, slug, title, status, sort) values
  ('17', 'blueprint', 'liquidation-reselling',      'Liquidation & Reselling Blueprint',          'soon', 17),
  ('18', 'blueprint', 'phone-charging-station',     'Phone Charging Station Business Blueprint',  'soon', 18),
  ('19', 'blueprint', 'car-wrap',                   'Car Wrap Business Startup Blueprint',        'soon', 19),
  ('20', 'blueprint', 'business-vehicle-financing', 'Business Vehicle Financing Blueprint',       'soon', 20),
  ('21', 'blueprint', 'franchise-ownership',        'Franchise Ownership Blueprint',              'soon', 21),
  ('22', 'blueprint', 'truck-parking-lot',          'Truck Parking Lot Business Blueprint',       'soon', 22),
  ('23', 'blueprint', 'crypto-atm-network',         'Crypto ATM Network Blueprint',               'soon', 23)
on conflict (id) do nothing;

update public.products set includes = '{01,03,04,09,15,16,17,18,19}' where id = 'builder';
update public.products set includes = '{05,06,07,08,20}'             where id = 'capital';
update public.products set includes = '{02,10,11,12,13,14,21,22,23}' where id = 'acquisition';
