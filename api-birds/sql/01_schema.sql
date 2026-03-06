--
-- PostgreSQL database dump
--

\restrict FOySaoSsbRenseX7uQg17cFYz9X9RjAxdu6E2urOimzlIdHZsAMK7p9s2Oh3i86

-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.6

-- Started on 2026-03-06 02:41:16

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

DROP DATABASE birds;
--
-- TOC entry 4945 (class 1262 OID 49550)
-- Name: birds; Type: DATABASE; Schema: -; Owner: postgres
--

CREATE DATABASE birds WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'French_France.1252';


ALTER DATABASE birds OWNER TO postgres;

\unrestrict FOySaoSsbRenseX7uQg17cFYz9X9RjAxdu6E2urOimzlIdHZsAMK7p9s2Oh3i86
\connect birds
\restrict FOySaoSsbRenseX7uQg17cFYz9X9RjAxdu6E2urOimzlIdHZsAMK7p9s2Oh3i86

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

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 218 (class 1259 OID 49638)
-- Name: continent; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.continent (
    id_continent integer NOT NULL,
    nom_continent character varying(100) NOT NULL
);


ALTER TABLE public.continent OWNER TO postgres;

--
-- TOC entry 217 (class 1259 OID 49637)
-- Name: continent_id_continent_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.continent_id_continent_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.continent_id_continent_seq OWNER TO postgres;

--
-- TOC entry 4946 (class 0 OID 0)
-- Dependencies: 217
-- Name: continent_id_continent_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.continent_id_continent_seq OWNED BY public.continent.id_continent;


--
-- TOC entry 224 (class 1259 OID 49666)
-- Name: espece; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.espece (
    id_espece integer NOT NULL,
    nom_commun character varying(150) NOT NULL,
    nom_scientifique character varying(150) NOT NULL,
    description text,
    id_taxonomie integer NOT NULL,
    poids_min integer,
    poids_max integer,
    taille_min integer,
    taille_max integer,
    envergure_min integer,
    envergure_max integer,
    longevite integer,
    nombre_individus bigint,
    CONSTRAINT check_envergure CHECK (((envergure_min IS NULL) OR (envergure_max IS NULL) OR (envergure_min <= envergure_max))),
    CONSTRAINT check_poids CHECK (((poids_min IS NULL) OR (poids_max IS NULL) OR (poids_min <= poids_max))),
    CONSTRAINT check_taille CHECK (((taille_min IS NULL) OR (taille_max IS NULL) OR (taille_min <= taille_max)))
);


ALTER TABLE public.espece OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 49665)
-- Name: espece_id_espece_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.espece_id_espece_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.espece_id_espece_seq OWNER TO postgres;

--
-- TOC entry 4947 (class 0 OID 0)
-- Dependencies: 223
-- Name: espece_id_espece_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.espece_id_espece_seq OWNED BY public.espece.id_espece;


--
-- TOC entry 226 (class 1259 OID 49689)
-- Name: image; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.image (
    id_image integer NOT NULL,
    url text NOT NULL,
    description text,
    date_prise date,
    id_espece integer NOT NULL,
    nom_auteur character varying(100),
    prenom_auteur character varying(100),
    site_source text
);


ALTER TABLE public.image OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 49688)
-- Name: image_id_image_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.image_id_image_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.image_id_image_seq OWNER TO postgres;

--
-- TOC entry 4948 (class 0 OID 0)
-- Dependencies: 225
-- Name: image_id_image_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.image_id_image_seq OWNED BY public.image.id_image;


--
-- TOC entry 220 (class 1259 OID 49647)
-- Name: pays; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.pays (
    id_pays integer NOT NULL,
    nom_pays character varying(150) NOT NULL,
    id_continent integer NOT NULL
);


ALTER TABLE public.pays OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 49646)
-- Name: pays_id_pays_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.pays_id_pays_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.pays_id_pays_seq OWNER TO postgres;

--
-- TOC entry 4949 (class 0 OID 0)
-- Dependencies: 219
-- Name: pays_id_pays_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.pays_id_pays_seq OWNED BY public.pays.id_pays;


--
-- TOC entry 227 (class 1259 OID 49707)
-- Name: presence; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.presence (
    id_espece integer NOT NULL,
    id_pays integer NOT NULL
);


ALTER TABLE public.presence OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 49659)
-- Name: taxonomie; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.taxonomie (
    id_taxonomie integer NOT NULL,
    ordre character varying(150) NOT NULL,
    famille character varying(150) NOT NULL,
    genre character varying(150) NOT NULL
);


ALTER TABLE public.taxonomie OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 49658)
-- Name: taxonomie_id_taxonomie_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.taxonomie_id_taxonomie_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.taxonomie_id_taxonomie_seq OWNER TO postgres;

--
-- TOC entry 4950 (class 0 OID 0)
-- Dependencies: 221
-- Name: taxonomie_id_taxonomie_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.taxonomie_id_taxonomie_seq OWNED BY public.taxonomie.id_taxonomie;


--
-- TOC entry 4766 (class 2604 OID 49641)
-- Name: continent id_continent; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.continent ALTER COLUMN id_continent SET DEFAULT nextval('public.continent_id_continent_seq'::regclass);


--
-- TOC entry 4769 (class 2604 OID 49669)
-- Name: espece id_espece; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.espece ALTER COLUMN id_espece SET DEFAULT nextval('public.espece_id_espece_seq'::regclass);


--
-- TOC entry 4770 (class 2604 OID 49692)
-- Name: image id_image; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.image ALTER COLUMN id_image SET DEFAULT nextval('public.image_id_image_seq'::regclass);


--
-- TOC entry 4767 (class 2604 OID 49650)
-- Name: pays id_pays; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pays ALTER COLUMN id_pays SET DEFAULT nextval('public.pays_id_pays_seq'::regclass);


--
-- TOC entry 4768 (class 2604 OID 49662)
-- Name: taxonomie id_taxonomie; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.taxonomie ALTER COLUMN id_taxonomie SET DEFAULT nextval('public.taxonomie_id_taxonomie_seq'::regclass);


--
-- TOC entry 4775 (class 2606 OID 49645)
-- Name: continent continent_nom_continent_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.continent
    ADD CONSTRAINT continent_nom_continent_key UNIQUE (nom_continent);


--
-- TOC entry 4777 (class 2606 OID 49643)
-- Name: continent continent_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.continent
    ADD CONSTRAINT continent_pkey PRIMARY KEY (id_continent);


--
-- TOC entry 4783 (class 2606 OID 49675)
-- Name: espece espece_nom_scientifique_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.espece
    ADD CONSTRAINT espece_nom_scientifique_key UNIQUE (nom_scientifique);


--
-- TOC entry 4785 (class 2606 OID 49673)
-- Name: espece espece_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.espece
    ADD CONSTRAINT espece_pkey PRIMARY KEY (id_espece);


--
-- TOC entry 4787 (class 2606 OID 49696)
-- Name: image image_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.image
    ADD CONSTRAINT image_pkey PRIMARY KEY (id_image);


--
-- TOC entry 4779 (class 2606 OID 49652)
-- Name: pays pays_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pays
    ADD CONSTRAINT pays_pkey PRIMARY KEY (id_pays);


--
-- TOC entry 4789 (class 2606 OID 49711)
-- Name: presence presence_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.presence
    ADD CONSTRAINT presence_pkey PRIMARY KEY (id_espece, id_pays);


--
-- TOC entry 4781 (class 2606 OID 49664)
-- Name: taxonomie taxonomie_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.taxonomie
    ADD CONSTRAINT taxonomie_pkey PRIMARY KEY (id_taxonomie);


--
-- TOC entry 4790 (class 2606 OID 49653)
-- Name: pays fk_continent; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pays
    ADD CONSTRAINT fk_continent FOREIGN KEY (id_continent) REFERENCES public.continent(id_continent) ON DELETE CASCADE;


--
-- TOC entry 4792 (class 2606 OID 49756)
-- Name: image fk_espece; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.image
    ADD CONSTRAINT fk_espece FOREIGN KEY (id_espece) REFERENCES public.espece(id_espece) ON DELETE CASCADE;


--
-- TOC entry 4793 (class 2606 OID 49761)
-- Name: presence fk_presence_espece; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.presence
    ADD CONSTRAINT fk_presence_espece FOREIGN KEY (id_espece) REFERENCES public.espece(id_espece) ON DELETE CASCADE;


--
-- TOC entry 4794 (class 2606 OID 49717)
-- Name: presence fk_presence_pays; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.presence
    ADD CONSTRAINT fk_presence_pays FOREIGN KEY (id_pays) REFERENCES public.pays(id_pays) ON DELETE CASCADE;


--
-- TOC entry 4791 (class 2606 OID 49676)
-- Name: espece fk_taxonomie; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.espece
    ADD CONSTRAINT fk_taxonomie FOREIGN KEY (id_taxonomie) REFERENCES public.taxonomie(id_taxonomie) ON DELETE RESTRICT;


-- Completed on 2026-03-06 02:41:17

--
-- PostgreSQL database dump complete
--

\unrestrict FOySaoSsbRenseX7uQg17cFYz9X9RjAxdu6E2urOimzlIdHZsAMK7p9s2Oh3i86

