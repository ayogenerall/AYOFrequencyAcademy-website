-- Blueprint 10 — The Complete Car Rental Business Blueprint (Prestige Motion Case Study Edition)
-- PDF lives in the private bucket at blueprints/10/AFA-10-Car-Rental-Business-Blueprint.pdf
update public.products
   set status = 'live',
       title = 'The Complete Car Rental Business Blueprint',
       file_path = '10/AFA-10-Car-Rental-Business-Blueprint.pdf',
       file_name = 'AFA-10-Car-Rental-Business-Blueprint.pdf'
 where id = '10';
