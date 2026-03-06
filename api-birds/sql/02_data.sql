--
-- PostgreSQL database dump
--

\restrict g6UqtxT55In8Rbyv7wBwk2gzT7XkVqiGQa2E23eA04BT3zJb6b99JQXj29Ccv7A

-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.6

-- Started on 2026-03-06 02:43:27

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 4933 (class 0 OID 49638)
-- Dependencies: 218
-- Data for Name: continent; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.continent (id_continent, nom_continent) FROM stdin;
1	Europe
2	Afrique
3	Asie
4	Amérique du Nord
5	Amérique du Sud
6	Océanie
\.


--
-- TOC entry 4937 (class 0 OID 49659)
-- Dependencies: 222
-- Data for Name: taxonomie; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.taxonomie (id_taxonomie, ordre, famille, genre) FROM stdin;
1	Accipitriformes	Accipitridae	Aquila
2	Passeriformes	Corvidae	Corvus
3	Strigiformes	Strigidae	Bubo
4	Psittaciformes	Psittacidae	Ara
5	Passeriformes	Passeridae	Passer
6	test	test	test
7	test2	test2	test2
8	test3	test3	test3
9	Procellariiformes	Diomédéidés	Thalassarche
10	Passériformes	Alaudidés	Lullula
11	Passériformes	Alaudidés	Melanocorypha
12	fefefe	fefefe	fefef
13	kdkdkdkd	kdkdkdk	jdjdjd
14	DLihefqlhe	podupzu	ZDPIHZcdn
\.


--
-- TOC entry 4939 (class 0 OID 49666)
-- Dependencies: 224
-- Data for Name: espece; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.espece (id_espece, nom_commun, nom_scientifique, description, id_taxonomie, poids_min, poids_max, taille_min, taille_max, envergure_min, envergure_max, longevite, nombre_individus) FROM stdin;
16	Aigle impérial	Aquila heliaca	L'Aigle impérial adulte a un plumage brun sombre avec une tête contrastée. La gorge et le bas des joues sont comme le corps alors que le dessus de la tête, la nuque et les côtés du cou sont pâles et teintés de roussâtre. L'avant du bras à partir du poignet est souvent plus ou moins de cette même teinte claire. Mais surtout, des taches blanches s'observent dorsalement au niveau des scapulaires Les culottes et les tarses peuvent également être plus clairs. L'iris est jaune. (L'Aigle royal adulte présente aussi un contraste céphalique, mais lui a la face nettement sombre. Il n' a pas de zone pâle au poignet mais ailleurs sur les couvertures. Enfin culottes et tarses sont sombres)\nL'impérial juvénile a un plumage très différent. Les plumes de contour sont largement teintées de beige-crème, ce qui fait que l'oiseau de loin apparaît entièrement pâle. Les rémiges et les rectrices sont terminées de cette même teinte claire. (Il en va bien différemment chez le jeune royal. Il est sombre comme l'adulte, mais avec les rémiges primaires et les rectrices blanches à bord brun sombre, ce qui se voit bien surtout sur le jeune en vol)\nL'Aigle impérial n'acquiert son plumage adulte définitif qu'à l'âge de 6 ans. On imagine bien la complexité des plumages de transition, d'abord d'aspect "jeune" au début puis d'aspect "adulte" à la fin.\nL'espèce est monotypique, c'est-à-dire qu'il n'y a pas de sous-espèces.	1	2400	4530	72	90	180	214	25	10000
1	Aigle royal	Aquila chrysaetos	Grand rapace puissant présent dans l’hémisphère nord.	1	3000	6698	66	100	180	230	27	250000
15	Albatros à nez jaune	Thalassarche chlororhynchos	L'Albatros à nez jaune est une espèce de taille relativement modeste. En comparaison, l'Albatros hurleur peut peser plus de 10 kilos et mesurer jusqu'à trois mètres d'envergure. Cet oiseau doit son nom à la large rayure jaune qui recouvre la partie sommitale du bec et qui se termine par une courte extrémité rosée. Le reste du bec est entièrement noir. La tête est grise, les parties supérieures, manteau, dos et couvertures alaires, gris-noir. Un anneau blanc entoure le cou et cette coloration blanche s'étend au reste du dessous. Les couvertures sous-alaires sont également blanches, mais avec de fines bordures sombres. Pas de dimorphisme sexuel, le mâle et la femelle sont rigoureusement identiques. Les jeunes ont une une tête entièrement blanche. Leur bec est monochrome noir et ne porte pas	9	2000	3000	70	76	180	210	40	65000
14	Albatros à sourcils noirs	Thalassarche melanophris	Grand pélagique de l'hémisphère sud. Taille supérieure au Fou de Bassan. Niche notamment aux Kerguelen. Occasionnel en Europe et en France (est cependant l'espèce d'albatros la plus observée). Oiseau immense ayant jusqu'à 2,5 m d'envergure ! Description de l'adulte : ailes longues, étroites et noires (la partie centrale inférieure est cependant blanche), queue noire courte, dos noir, reste du corps blanc pur, petit masque noir autour de l'oeil évoquant un sourcil, bec crochu jaune à pointe rouge et à narines tubulaires. Les observations d'albatros à sourcils noirs en Europe sont faites en haute-mer	9	3000	4500	80	95	200	240	50	1400000
4	Ara bleu (hyacinthe)	Ara ararauna	Perroquet coloré vivant en Amérique du Sud.	3	1200	1700	95	100	120	139	45	7000
2	Corbeau noir	Corvus corone	Oiseau intelligent et opportuniste.	2	400	650	45	51	84	100	10	40000000
5	Faucon pèlerin	Falco peregrinus	Rapace le plus rapide du monde.	1	600	1500	35	50	80	120	12	250000
3	Grand-duc d’Europe	Bubo bubo	Un des plus grands hiboux du monde.	4	1500	4200	59	73	138	170	25	200000
13	Moineau domestique	Passer domesticus	Mâle : calotte grise, joues blanches, bavette noire sur la gorge.\n\nFemelle : plumage brun-gris plus uniforme, sans bavette noire.	5	24	39	14	16	19	25	10	1600000000
18	Aigle de Bonelli	Aquila fasciata	L'Aigle de Bonelli est un aigle de taille moyenne, au plumage contrasté et à la silhouette caractéristique. La longueur de la queue, équivalente à la largeur de l'aile ou même un peu supérieure, l'apparente à l'Aigle botté, mais au vol, la petite tête et la longue queue évoquent plutôt la Bondrée apivore, d'où une possible confusion en mauvaise lumière.\nL'adulte a le dessus d'un brun moyen avec les rémiges plus sombres, mais ce qui se voit bien au vol, c'est la tache claire au milieu du dos.\nEn vue de dessous, le contraste entre les ailes et le corps est frappant et évite toute confusion. En effet, le corps est blanc avec des stries sombres plus ou moins marquées mais peu visibles à distance. Les couvertures quant à elles sont sombres et même franchement noires pour les plus grandes. Les rémiges sont grises, avec toutefois la main un peu plus pâle, mais cela accentue l'aspect sombre du dessous de l'aile. La queue est grise comme les mains avec une barre noire terminale bien nette.\nAu posé de face, on notera surtout la pâleur du plumage du corps, y compris des culottes et des tarses, celle de l'iris, et la robustesse du bec contrastant avec la finesse de la tête.\nLe juvénile est très différent de l'adulte. En vue de dessous, le corps et les couvertures alaires sont uniformément roux. Les rémiges sont pâles avec 6 doigts noirs à l'extrémité de la main. La queue est pâle elle aussi et dépourvue de barre noire terminale. L'oiseau fait plutôt penser à une Buse féroce qui n'aurait pas de taches sombres aux poignets et au ventre.	1	1500	2100	55	74	150	180	25	40000
17	Aigle ibérique	Aquila adalberti	L'Aigle ibérique est un des oiseaux de proie les plus rares sur le continent européen, il se reproduit uniquement dans la péninsule ibérique. La coloration du plumage le différencie assez nettement de l'Aigle impérial (Aquila heliaca) dont il a longtemps été considéré comme une sous-espèce.\nIl s'agit d'un aigle de forte constitution, au dessus presque uniformément marron rougeâtre sur lequel se détachent des taches irrégulières de couleur blanche au niveau des épaules. Le plumage des adultes est marron très sombre, avec parfois des tons rougeâtres dans la partie supérieure du dos.\nLes plumes de la tête et du cou sont très claires et de forme caractéristique lancéolée, habituellement jaunâtres ou blanc crémeux, et perçues à distance comme complétement blanches, surtout chez les aigles d'un grand âge. Le front est marron obscur, parfois presque noir, mais le détail le plus remarquable de son plumage est sans doute constitué par le bord antérieur blanc des ailes et par les taches blanc pur des épaules, de dimension variable, probablement en relation avec l'âge des oiseaux. La partie supérieure de la queue est gris clair, fréquemment presque blanche ou pointillée de marron avec une large bande subterminale noire et les pointes des rectrices blanches. Le reste du plumage est marron obscur presque noirâtre. L'iris a une couleur noisette, la cire et les pattes sont jaunes.\nLes aiglons sont de couleur rougeâtre pâle avec la gorge blanchâtre, de même que le croupion. La queue peut être marron rougeâtre ou grisâtre avec l'extrémité jaune-ocre, couleur qu'ils perdent rapidement à la première mue. En vol, on distingue facilement une tache étendue blanchâtre à la base des primaires. L'iris est marron foncé, la cire et les pattes jaunes. Aux alentours de deux ou trois ans, apparaissent des plumes marron sombre sur la gorge, la poitrine et sur les parties supérieures et inférieures des ailes. Le ventre demeure encore jaunâtre.\nLe plumage adulte définitif est atteint entre l'âge de 6 et 8 ans.	1	2500	4800	72	85	190	210	25	3000
20	Alouette calandre	Melanocorypha calandra	L'Alouette calandre est une grande alouette fortement charpentée, à queue relativement courte. Sa tête est munie d'un gros bec à culmen nettement courbe. L'œil est largement cerclé de blanc, avec un trait loral sombre à l'avant et un "sourcil" clair à l'arrière. La gorge est blanche et la base du cou porte un demi-collier noir évident surmonté de blanc. La poitrine ocre est légèrement tachetée. Le ventre est blanc cassé. Les flancs des oiseaux du sud de l'aire sont plus chauds. Les parties supérieures sont d'un brun moyen avec une barre brun sombre sur les couvertures moyennes.\nVue de dessous en vol, elle montre un dessous d'aile très sombre avec le bord postérieur blanc. On peut voir aussi les bords latéraux de la queue blancs mais de façon moins évidente.\nLes pattes sont roses, avec un ongle postérieur de la taille du doigt.\nLes deux sexes sont pratiquement similaires. Simplement, la tache noire du cou est plus réduite chez la femelle.\nLe juvénile se distingue par un collier noir très réduit, voire absent, et des tectrices supérieures bordées d'un ourlet pâle.	11	55	75	17	20	32	38	8	20000000
19	Alouette lulu	Lullula arborea	L'Alouette lulu est un oiseau que l'on identifie selon les circonstances à la silhouette, au plumage et à la voix. Elle est plus petite que l'Alouette des champs et plus compacte. En comparaison, ses ailes sont plus larges et plus arrondie. Sa queue est très nettement plus courte et le blanc est à l'extrémité et non sur les bords externes. Concernant le plumage, il faut regarder la tête qui montre de nets sourcils blancs qui se rejoignent sur la nuque et des couvertures auriculaires roux chamois avec souvent une tache claire sous l'oeil. Ensuite il faut s'intéresser au bord de l'aile au niveau de la main où se trouve un insigne caractéristique de l'espèce. L'alula est largement blanchâtre et juste en arrière, les couvertures primaires sont noires à la base et blanches à l'extrémité, ce qui donne un insigne " blanc-noir-blanc " longitudinal bien visible. On verra la voix au chapitre suivant. On peut noter également un bec plus fin, rose à la base de la mandibule inférieure, un ongle postérieur plus long.\nAutrement, le plumage est assez similaire. Parties supérieures brunes striées de brun noirâtre. Parties inférieures blanc crème avec des stries brun noirâtre, fines sur la poitrine et indistinctes sur les flancs. En revanche, en vue de dessous en vol, l'aspect est très différent de celui de l'Alouette des champs. Les rémiges noirâtres contrastent avec les couvertures blanches et la queue noire à bout blanc contraste avec les sous-caudales blanches.\nLe juvénile a les tectrices de la tête, du manteau et du dos ainsi que les couvertures alaires et les tertiaires brun sombre avec une large bordure beige chamois et une extrémité blanche. Cela donne à la tête un aspect moucheté et aux parties supérieures un aspect écailleux. Son patron de tête est plus marqué. Ainsi on voit mieux que chez l'adulte la moustache noire, la sous-moustache blanche et le trait malaire noir bordant la gorge blanche.\nIl n'y a pas de dimorphisme sexuel. La sous-espèce " pallida " du sud de l'Europe est un peu plus pâle et plus grise.	10	25	35	13	13	26	30	6	7000000
\.


--
-- TOC entry 4941 (class 0 OID 49689)
-- Dependencies: 226
-- Data for Name: image; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.image (id_image, url, description, date_prise, id_espece, nom_auteur, prenom_auteur, site_source) FROM stdin;
9	http://127.0.0.1:5000/uploads/moineau.jpg	\N	\N	13	durand	lucas	upload
10	http://127.0.0.1:5000/uploads/albatros_1.jpg	\N	\N	14	\N	DAVID	upload
11	http://127.0.0.1:5000/uploads/albatrosNezJaune_1.jpg	\N	\N	15	Kent Mackay	\N	upload
12	http://127.0.0.1:5000/uploads/aigleimperial_1.jpg	\N	\N	16	Petersson	\N	upload
13	http://127.0.0.1:5000/uploads/aigleiberique_1.jpg	\N	\N	17	Fasol	\N	upload
14	http://127.0.0.1:5000/uploads/aiglebonelli_1.jpg	\N	\N	18	Buysse	\N	upload
15	http://127.0.0.1:5000/uploads/alouettelulu_1.jpg	\N	\N	19	Poncelet	\N	upload
16	http://127.0.0.1:5000/uploads/alouettecalandre_1.jpg	\N	\N	20	Lecoutier	Florent	upload
4	https://upload.wikimedia.org/wikipedia/commons/f/f7/016_Wild_Golden_Eagle_in_flight_at_Pfyn-Finges_%28Switzerland%29_Photo_by_Giles_Laurent.jpg	\N	\N	1	Giles	laurent	\N
6	https://upload.wikimedia.org/wikipedia/commons/e/ec/Ara_ararauna_Luc_Viatour.jpg	\N	\N	4	Luc	Viatour	https://lucnix.be/
5	https://upload.wikimedia.org/wikipedia/commons/9/9d/Carrion_crow_2022_04_05_05_02.jpg	\N	\N	2	Alexis	Lours	\N
8	https://upload.wikimedia.org/wikipedia/commons/2/21/Falco_peregrinus_-_01.jpg	\N	\N	5	Carlos	delgado	https://commons.wikimedia.org/
7	https://upload.wikimedia.org/wikipedia/commons/4/4b/Bubo_September_2014-5a.jpg	\N	\N	3	WikiMedia Commons	\N	https://commons.wikimedia.org
\.


--
-- TOC entry 4935 (class 0 OID 49647)
-- Dependencies: 220
-- Data for Name: pays; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.pays (id_pays, nom_pays, id_continent) FROM stdin;
1	France	1
2	Allemagne	1
3	Kenya	2
4	Brésil	5
5	Canada	4
6	Australie	6
\.


--
-- TOC entry 4942 (class 0 OID 49707)
-- Dependencies: 227
-- Data for Name: presence; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.presence (id_espece, id_pays) FROM stdin;
1	1
1	2
2	1
3	1
4	4
\.


--
-- TOC entry 4948 (class 0 OID 0)
-- Dependencies: 217
-- Name: continent_id_continent_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.continent_id_continent_seq', 6, true);


--
-- TOC entry 4949 (class 0 OID 0)
-- Dependencies: 223
-- Name: espece_id_espece_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.espece_id_espece_seq', 23, true);


--
-- TOC entry 4950 (class 0 OID 0)
-- Dependencies: 225
-- Name: image_id_image_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.image_id_image_seq', 18, true);


--
-- TOC entry 4951 (class 0 OID 0)
-- Dependencies: 219
-- Name: pays_id_pays_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.pays_id_pays_seq', 6, true);


--
-- TOC entry 4952 (class 0 OID 0)
-- Dependencies: 221
-- Name: taxonomie_id_taxonomie_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.taxonomie_id_taxonomie_seq', 14, true);


-- Completed on 2026-03-06 02:43:27

--
-- PostgreSQL database dump complete
--

\unrestrict g6UqtxT55In8Rbyv7wBwk2gzT7XkVqiGQa2E23eA04BT3zJb6b99JQXj29Ccv7A

