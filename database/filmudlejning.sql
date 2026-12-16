--
-- PostgreSQL database dump
--

\restrict BD8NEz3wFVvMZIjoWQF9BFGd5vUJzsWgZgbHmPq5x61bc4TeusXQtqNxmTt3flG

-- Dumped from database version 18.6 (Homebrew)
-- Dumped by pg_dump version 18.6

-- Started on 2026-12-16 12:11:56 CET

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
-- TOC entry 224 (class 1259 OID 16688)
-- Name: actors; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.actors (
    id integer NOT NULL,
    first_name character varying(80) NOT NULL,
    last_name character varying(80) NOT NULL,
    img character varying(255),
    summary text
);


ALTER TABLE public.actors OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 16687)
-- Name: actors_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.actors_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.actors_id_seq OWNER TO postgres;

--
-- TOC entry 3927 (class 0 OID 0)
-- Dependencies: 223
-- Name: actors_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.actors_id_seq OWNED BY public.actors.id;


--
-- TOC entry 222 (class 1259 OID 16667)
-- Name: age_ratings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.age_ratings (
    id integer NOT NULL,
    rating character varying(3) NOT NULL
);


ALTER TABLE public.age_ratings OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 16666)
-- Name: age_ratings_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

ALTER TABLE public.age_ratings ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.age_ratings_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 226 (class 1259 OID 16698)
-- Name: customers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.customers (
    id integer NOT NULL,
    first_name character varying(80) CONSTRAINT customers_c_first_name_not_null NOT NULL,
    last_name character varying(80) CONSTRAINT customers_c_last_name_not_null NOT NULL,
    email character varying(500) NOT NULL,
    username character varying(20) NOT NULL
);


ALTER TABLE public.customers OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 16697)
-- Name: customers_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.customers_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.customers_id_seq OWNER TO postgres;

--
-- TOC entry 3928 (class 0 OID 0)
-- Dependencies: 225
-- Name: customers_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.customers_id_seq OWNED BY public.customers.id;


--
-- TOC entry 220 (class 1259 OID 16655)
-- Name: films; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.films (
    id integer NOT NULL,
    title character varying(200) NOT NULL,
    release_date date NOT NULL,
    duration integer NOT NULL,
    price numeric(3,0) NOT NULL,
    summary text NOT NULL,
    age_rating_id integer NOT NULL,
    img character varying(255),
    language character varying(100) DEFAULT 'English'::character varying NOT NULL,
    video text DEFAULT '/videos/demo-film.mp4'::text CONSTRAINT films_video_url_not_null NOT NULL,
    trailer text
);


ALTER TABLE public.films OWNER TO postgres;

--
-- TOC entry 232 (class 1259 OID 16786)
-- Name: films_actors; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.films_actors (
    film_id integer CONSTRAINT actors_films_film_id_not_null NOT NULL,
    actor_id integer CONSTRAINT actors_films_actor_id_not_null NOT NULL
);


ALTER TABLE public.films_actors OWNER TO postgres;

--
-- TOC entry 231 (class 1259 OID 16768)
-- Name: films_genres; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.films_genres (
    film_id integer NOT NULL,
    genre_id integer NOT NULL
);


ALTER TABLE public.films_genres OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 16654)
-- Name: films_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

ALTER TABLE public.films ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.films_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 230 (class 1259 OID 16760)
-- Name: genres; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.genres (
    id integer NOT NULL,
    title character varying(50) NOT NULL
);


ALTER TABLE public.genres OWNER TO postgres;

--
-- TOC entry 229 (class 1259 OID 16759)
-- Name: genres_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.genres_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.genres_id_seq OWNER TO postgres;

--
-- TOC entry 3929 (class 0 OID 0)
-- Dependencies: 229
-- Name: genres_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.genres_id_seq OWNED BY public.genres.id;


--
-- TOC entry 228 (class 1259 OID 16736)
-- Name: rentals; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.rentals (
    id integer NOT NULL,
    customer_id integer NOT NULL,
    film_id integer NOT NULL,
    rental_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    due_at timestamp with time zone DEFAULT (CURRENT_TIMESTAMP + '24:00:00'::interval) NOT NULL,
    returned_at timestamp with time zone
);


ALTER TABLE public.rentals OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 16735)
-- Name: rentals_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.rentals_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.rentals_id_seq OWNER TO postgres;

--
-- TOC entry 3930 (class 0 OID 0)
-- Dependencies: 227
-- Name: rentals_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.rentals_id_seq OWNED BY public.rentals.id;


--
-- TOC entry 3730 (class 2604 OID 16691)
-- Name: actors id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actors ALTER COLUMN id SET DEFAULT nextval('public.actors_id_seq'::regclass);


--
-- TOC entry 3731 (class 2604 OID 16701)
-- Name: customers id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.customers ALTER COLUMN id SET DEFAULT nextval('public.customers_id_seq'::regclass);


--
-- TOC entry 3735 (class 2604 OID 16763)
-- Name: genres id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.genres ALTER COLUMN id SET DEFAULT nextval('public.genres_id_seq'::regclass);


--
-- TOC entry 3732 (class 2604 OID 16739)
-- Name: rentals id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rentals ALTER COLUMN id SET DEFAULT nextval('public.rentals_id_seq'::regclass);


--
-- TOC entry 3913 (class 0 OID 16688)
-- Dependencies: 224
-- Data for Name: actors; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.actors VALUES (71, 'Jaafar', 'Jackson', '/images/actors/jaafar-jackson.jpeg', 'Jaafar Jackson is an American singer, dancer, and actor born in Los Angeles to Jermaine Jackson. Following early music releases, he made his acclaimed feature film debut portraying his iconic uncle in the 2026 biographical drama Michael.');
INSERT INTO public.actors VALUES (1, 'Jennifer', 'Lawrence', '/images/actors/jennifer-lawrence.jpg', 'American actress known for Katniss Everdeen in The Hunger Games, Silver Linings Playbook, and American Hustle.');
INSERT INTO public.actors VALUES (2, 'Mark', 'Hamill', '/images/actors/mark-hamill.jpg', 'American actor and voice artist best known as Luke Skywalker in Star Wars and the Joker in Batman animation.');
INSERT INTO public.actors VALUES (3, 'Harrison', 'Ford', '/images/actors/harrison-ford.jpg', 'American actor famous for playing Han Solo in Star Wars and the title archaeologist in Indiana Jones.');
INSERT INTO public.actors VALUES (4, 'Sigourney', 'Weaver', '/images/actors/sigourney-weaver.jpg', 'American actress widely known as Ellen Ripley in the Alien franchise as well as roles in Ghostbusters and Avatar.');
INSERT INTO public.actors VALUES (5, 'Dylan', 'O''Brien', '/images/actors/dylan-obrien.jpg', 'American actor known for Thomas in The Maze Runner trilogy and Stiles Stilinski in Teen Wolf.');
INSERT INTO public.actors VALUES (6, 'Shailene', 'Woodley', '/images/actors/shailene-woodley.jpg', 'American actress recognized for Tris Prior in the Divergent series, The Fault in Our Stars, and Big Little Lies.');
INSERT INTO public.actors VALUES (7, 'Hugh', 'Jackman', '/images/actors/hugh-jackman.jpg', 'Australian actor known for portraying Wolverine in the X-Men films, The Greatest Showman, and Prisoners.');
INSERT INTO public.actors VALUES (8, 'Ian', 'McKellen', '/images/actors/ian-mckellen.jpg', 'English stage and screen actor celebrated for playing Gandalf in The Lord of the Rings and Magneto in X-Men.');
INSERT INTO public.actors VALUES (9, 'Elijah', 'Wood', '/images/actors/elijah-wood.jpg', 'American actor best known as Frodo Baggins in The Lord of the Rings trilogy and for roles in Wilfred and Maniac.');
INSERT INTO public.actors VALUES (10, 'Tom', 'Hanks', '/images/actors/tom-hanks.jpg', 'American actor known for Forrest Gump, Cast Away, Saving Private Ryan, and voicing Woody in Toy Story.');
INSERT INTO public.actors VALUES (11, 'Arnold', 'Schwarzenegger', '/images/actors/arnold-schwarzenegger.jpg', 'Austrian-American actor and former governor famous for The Terminator, Predator, and Commando.');
INSERT INTO public.actors VALUES (12, 'Michael J.', 'Fox', '/images/actors/michael-j-fox.jpg', 'Canadian-American actor best known as Marty McFly in Back to the Future and Alex P. Keaton in Family Ties.');
INSERT INTO public.actors VALUES (13, 'Shameik', 'Moore', '/images/actors/shameik-moore.jpg', 'American actor and singer known for voicing Miles Morales in Spider-Man: Into the Spider-Verse and Dope.');
INSERT INTO public.actors VALUES (14, 'Hailee', 'Steinfeld', '/images/actors/hailee-steinfeld.jpg', 'American actress and singer known for True Grit, The Edge of Seventeen, Pitch Perfect, and Gwen Stacy in Spider-Verse.');
INSERT INTO public.actors VALUES (15, 'Ryunosuke', 'Kamiki', '/images/actors/ryunosuke-kamiki.jpg', 'Japanese actor and voice actor recognized for Your Name., Spirited Away, and Godzilla Minus One.');
INSERT INTO public.actors VALUES (16, 'Joaquin', 'Phoenix', '/images/actors/joaquin-phoenix.jpg', 'American actor known for his performances in Joker, Gladiator, Her, and Walk the Line.');
INSERT INTO public.actors VALUES (17, 'Sam', 'Neill', '/images/actors/sam-neill.jpg', 'New Zealand actor best known as Dr. Alan Grant in Jurassic Park along with roles in The Piano and Peaky Blinders.');
INSERT INTO public.actors VALUES (18, 'Laura', 'Dern', '/images/actors/laura-dern.jpg', 'American actress known for Jurassic Park, Blue Velvet, Wild, and Marriage Story.');
INSERT INTO public.actors VALUES (19, 'Jeff', 'Goldblum', '/images/actors/jeff-goldblum.jpg', 'American actor famous for playing Dr. Ian Malcolm in Jurassic Park as well as The Fly and Thor: Ragnarok.');
INSERT INTO public.actors VALUES (20, 'Julie', 'Andrews', '/images/actors/julie-andrews.jpg', 'English actress and singer iconic for leading roles in Mary Poppins and The Sound of Music.');
INSERT INTO public.actors VALUES (21, 'Emma', 'Thompson', '/images/actors/emma-thompson.jpg', 'English actress and screenwriter known for Howards End, Sense and Sensibility, and the Harry Potter films.');
INSERT INTO public.actors VALUES (22, 'Ryan', 'Reynolds', '/images/actors/ryan-reynolds.jpg', 'Canadian-American actor known for playing Deadpool, Free Guy, The Proposal, and Buried.');
INSERT INTO public.actors VALUES (23, 'Macaulay', 'Culkin', '/images/actors/macaulay-culkin.jpg', 'American actor best known for playing Kevin McCallister in Home Alone and Home Alone 2: Lost in New York.');
INSERT INTO public.actors VALUES (24, 'Patton', 'Oswalt', '/images/actors/patton-oswalt.jpg', 'American stand-up comedian and actor known for Ratatouille, The King of Queens, and Veep.');
INSERT INTO public.actors VALUES (25, 'Tom', 'Holland', '/images/actors/tom-holland.jpg', 'English actor widely known for portraying Peter Parker / Spider-Man in the Marvel Cinematic Universe and Uncharted.');
INSERT INTO public.actors VALUES (26, 'Robert', 'Downey Jr.', '/images/actors/robert-downey-jr.jpg', 'American actor famous for playing Tony Stark / Iron Man in the Marvel Cinematic Universe as well as Chaplin and Oppenheimer.');
INSERT INTO public.actors VALUES (27, 'Leonardo', 'DiCaprio', '/images/actors/leonardo-dicaprio.jpg', 'American actor known for starring in Titanic, Inception, The Revenant, and The Wolf of Wall Street.');
INSERT INTO public.actors VALUES (28, 'Kate', 'Winslet', '/images/actors/kate-winslet.jpg', 'English actress acclaimed for roles in Titanic, Eternal Sunshine of the Spotless Mind, and The Reader.');
INSERT INTO public.actors VALUES (29, 'Robin', 'Williams', '/images/actors/robin-williams.jpg', 'American comedian and actor loved for Good Will Hunting, Mrs. Doubtfire, Dead Poets Society, and Aladdin.');
INSERT INTO public.actors VALUES (30, 'Roberto', 'Benigni', '/images/actors/roberto-benigni.jpg', 'Italian actor and director best known for starring in and directing the drama Life Is Beautiful.');
INSERT INTO public.actors VALUES (31, 'Mandy', 'Moore', '/images/actors/mandy-moore.jpg', 'American singer and actress known for voicing Rapunzel in Tangled and starring in A Walk to Remember and This Is Us.');
INSERT INTO public.actors VALUES (32, 'Zachary', 'Levi', '/images/actors/zachary-levi.jpg', 'American actor known for voicing Flynn Rider in Tangled and playing the title hero in Shazam! and Chuck.');
INSERT INTO public.actors VALUES (33, 'Bill', 'Murray', '/images/actors/bill-murray.jpg', 'American actor and comedian known for Ghostbusters, Groundhog Day, and Lost in Translation.');
INSERT INTO public.actors VALUES (34, 'Andie', 'MacDowell', '/images/actors/andie-macdowell.jpg', 'American actress and former model known for Groundhog Day, Four Weddings and a Funeral, and Sex, Lies, and Videotape.');
INSERT INTO public.actors VALUES (35, 'John', 'Travolta', '/images/actors/john-travolta.jpg', 'American actor and dancer famous for starring in Grease, Saturday Night Fever, and Pulp Fiction.');
INSERT INTO public.actors VALUES (36, 'Olivia', 'Newton-John', '/images/actors/olivia-newton-john.jpg', 'British-Australian singer and actress best known for playing Sandy Olsson in the musical Grease.');
INSERT INTO public.actors VALUES (37, 'Jennifer', 'Grey', '/images/actors/jennifer-grey.jpg', 'American actress best known for playing Frances "Baby" Houseman in Dirty Dancing and appearing in Ferris Bueller''s Day Off.');
INSERT INTO public.actors VALUES (38, 'Patrick', 'Swayze', '/images/actors/patrick-swayze.jpg', 'American actor, dancer, and singer famous for starring in Dirty Dancing and Ghost.');
INSERT INTO public.actors VALUES (39, 'Suraj', 'Sharma', '/images/actors/suraj-sharma.jpg', 'Indian actor known for his breakout lead role as Pi Patel in the adventure drama Life of Pi.');
INSERT INTO public.actors VALUES (40, 'Matt', 'Damon', '/images/actors/matt-damon.jpg', 'American actor and screenwriter known for Good Will Hunting, The Martian, and the Jason Bourne series.');
INSERT INTO public.actors VALUES (41, 'Jude', 'Law', '/images/actors/jude-law.jpg', 'English actor known for roles in The Talented Mr. Ripley, Cold Mountain, Sherlock Holmes, and The Young Pope.');
INSERT INTO public.actors VALUES (42, 'Song', 'Kang-ho', '/images/actors/song-kang-ho.jpg', 'South Korean actor acclaimed for starring in Parasite, Memories of Murder, and The Host.');
INSERT INTO public.actors VALUES (43, 'Choi', 'Woo-shik', '/images/actors/choi-woo-shik.jpg', 'South Korean-Canadian actor known for Parasite, Train to Busan, and Our Beloved Summer.');
INSERT INTO public.actors VALUES (44, 'Lindsay', 'Lohan', '/images/actors/lindsay-lohan.jpg', 'American actress and singer known for Mean Girls, Freaky Friday, and The Parent Trap.');
INSERT INTO public.actors VALUES (45, 'Rachel', 'McAdams', '/images/actors/rachel-mcadams.jpg', 'Canadian actress known for Mean Girls, The Notebook, Spotlight, and About Time.');
INSERT INTO public.actors VALUES (46, 'Richard', 'Gere', '/images/actors/richard-gere.jpg', 'American actor known for starring in Pretty Woman, An Officer and a Gentleman, and Chicago.');
INSERT INTO public.actors VALUES (47, 'Meg', 'Ryan', '/images/actors/meg-ryan.jpg', 'American actress best known for romantic comedies including When Harry Met Sally..., Sleepless in Seattle, and You''ve Got Mail.');
INSERT INTO public.actors VALUES (48, 'Jack', 'Nicholson', '/images/actors/jack-nicholson.jpg', 'American actor famous for roles in The Shining, One Flew Over the Cuckoo''s Nest, Chinatown, and As Good as It Gets.');
INSERT INTO public.actors VALUES (49, 'Helen', 'Hunt', '/images/actors/helen-hunt.jpg', 'American actress known for As Good as It Gets, Twister, Cast Away, and Mad About You.');
INSERT INTO public.actors VALUES (50, 'Johnny', 'Depp', '/images/actors/johnny-depp.jpg', 'American actor known for Captain Jack Sparrow in Pirates of the Caribbean, Edward Scissorhands, and Sweeney Todd.');
INSERT INTO public.actors VALUES (51, 'Demi', 'Moore', '/images/actors/demi-moore.jpg', 'American actress known for Ghost, A Few Good Men, Indecent Proposal, and The Substance.');
INSERT INTO public.actors VALUES (52, 'Hilary', 'Swank', '/images/actors/hilary-swank.jpg', 'American actress known for starring in Million Dollar Baby and Boys Don''t Cry.');
INSERT INTO public.actors VALUES (53, 'Clint', 'Eastwood', '/images/actors/clint-eastwood.jpg', 'American actor and filmmaker famous for westerns like The Good, the Bad and the Ugly and Unforgiven.');
INSERT INTO public.actors VALUES (54, 'Ben', 'Stiller', '/images/actors/ben-stiller.jpg', 'American actor and filmmaker known for Tropic Thunder, Zoolander, Meet the Parents, and The Secret Life of Walter Mitty.');
INSERT INTO public.actors VALUES (55, 'Adam', 'Sandler', '/images/actors/adam-sandler.jpg', 'American actor and comedian known for Uncut Gems, Happy Gilmore, 50 First Dates, and Big Daddy.');
INSERT INTO public.actors VALUES (56, 'Drew', 'Barrymore', '/images/actors/drew-barrymore.jpg', 'American actress and talk show host known for E.T. the Extra-Terrestrial, 50 First Dates, and The Wedding Singer.');
INSERT INTO public.actors VALUES (57, 'Emma', 'Stone', '/images/actors/emma-stone.jpg', 'American actress known for La La Land, Poor Things, Easy A, and Cruella.');
INSERT INTO public.actors VALUES (58, 'Jamie Lee', 'Curtis', '/images/actors/jamie-lee-curtis.jpg', 'American actress known for playing Laurie Strode in Halloween along with roles in Freaky Friday and Everything Everywhere All at Once.');
INSERT INTO public.actors VALUES (59, 'Chris', 'Pratt', '/images/actors/chris-pratt.jpg', 'American actor known for Star-Lord in Guardians of the Galaxy, the Jurassic World films, and Parks and Recreation.');
INSERT INTO public.actors VALUES (60, 'Marisa', 'Abela', '/images/actors/marisa-abela.jpg', 'English actress known for starring as Yasmin Kara-Hanani in Industry and Amy Winehouse in Back to Black.');
INSERT INTO public.actors VALUES (61, 'Sam', 'Worthington', '/images/actors/sam-worthington.jpg', 'Australian actor best known as Jake Sully in the Avatar films and for roles in Hacksaw Ridge and Terminator Salvation.');
INSERT INTO public.actors VALUES (62, 'Zoe', 'Saldaña', '/images/actors/zoe-saldana.jpg', 'American actress known for Neytiri in Avatar, Gamora in Guardians of the Galaxy, and Star Trek.');
INSERT INTO public.actors VALUES (63, 'Miles', 'Teller', '/images/actors/miles-teller.jpg', 'American actor known for Whiplash, Top Gun: Maverick, and The Spectacular Now.');
INSERT INTO public.actors VALUES (64, 'J.K.', 'Simmons', '/images/actors/jk-simmons.jpg', 'American actor known for Terence Fletcher in Whiplash, J. Jonah Jameson in Spider-Man, and Juno.');
INSERT INTO public.actors VALUES (65, 'Miley', 'Cyrus', '/images/actors/miley-cyrus.jpg', 'American singer and actress best known for Hannah Montana and her music career.');
INSERT INTO public.actors VALUES (66, 'Blake', 'Lively', '/images/actors/blake-lively.jpg', 'American actress known for Gossip Girl, The Age of Adaline, and A Simple Favor.');
INSERT INTO public.actors VALUES (67, 'Amanda', 'Bynes', '/images/actors/amanda-bynes.jpg', 'American former actress known for She''s the Man, Easy A, and The Amanda Show.');
INSERT INTO public.actors VALUES (68, 'Nobuhiko', 'Okamoto', '/images/actors/nobuhiko-okamoto.jpg', 'Japanese voice actor known for Bakugo in My Hero Academia, Nishinoya in Haikyu!!, and Rin in Blue Exorcist.');
INSERT INTO public.actors VALUES (69, 'Joseph', 'Zada', '/images/actors/joseph-zada.jpg', 'Australian actor known for playing young Haymitch Abernathy in The Hunger Games: Sunrise on the Reaping and Johnny Sinclair in We Were Liars.');
INSERT INTO public.actors VALUES (70, 'Mckenna', 'Grace', '/images/actors/mckenna-grace.jpg', 'American actress known for Ghostbusters: Afterlife, Gifted, and Maysilee Donner in The Hunger Games: Sunrise on the Reaping.');


--
-- TOC entry 3911 (class 0 OID 16667)
-- Dependencies: 222
-- Data for Name: age_ratings; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.age_ratings OVERRIDING SYSTEM VALUE VALUES (5, '+18');
INSERT INTO public.age_ratings OVERRIDING SYSTEM VALUE VALUES (1, '+0');
INSERT INTO public.age_ratings OVERRIDING SYSTEM VALUE VALUES (2, '+7');
INSERT INTO public.age_ratings OVERRIDING SYSTEM VALUE VALUES (3, '+12');
INSERT INTO public.age_ratings OVERRIDING SYSTEM VALUE VALUES (4, '+15');


--
-- TOC entry 3915 (class 0 OID 16698)
-- Dependencies: 226
-- Data for Name: customers; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.customers VALUES (3, 'Oliver', 'Nielsen', 'oliver.nielsen@example.dk', 'oliver_n');
INSERT INTO public.customers VALUES (4, 'Emma', 'Møller', 'emma.moller@example.dk', 'emma_m');
INSERT INTO public.customers VALUES (5, 'Noah', 'Kristensen', 'noah.kristensen@example.dk', 'noah_k');
INSERT INTO public.customers VALUES (6, 'Ida', 'Larsen', 'ida.larsen@example.dk', 'ida_l');
INSERT INTO public.customers VALUES (7, 'Lucas', 'Sørensen', 'lucas.sorensen@example.dk', 'lucas_s');
INSERT INTO public.customers VALUES (8, 'Alma', 'Rasmussen', 'alma.rasmussen@example.dk', 'alma_r');
INSERT INTO public.customers VALUES (9, 'William', 'Jørgensen', 'william.jorgensen@example.dk', 'william_j');
INSERT INTO public.customers VALUES (10, 'Clara', 'Petersen', 'clara.petersen@example.dk', 'clara_p');
INSERT INTO public.customers VALUES (11, 'Liam', 'Hansen', 'liam.hansen@example.dk', 'liam_h');
INSERT INTO public.customers VALUES (12, 'Ella', 'Madsen', 'ella.madsen@example.dk', 'ella_m');
INSERT INTO public.customers VALUES (13, 'Victor', 'Eriksen', 'victor.eriksen@example.dk', 'victor_e');
INSERT INTO public.customers VALUES (14, 'Sofie', 'Holm', 'sofie.holm@example.dk', 'sofie_h');
INSERT INTO public.customers VALUES (15, 'Emil', 'Olsen', 'emil.olsen@example.dk', 'emil_o');
INSERT INTO public.customers VALUES (16, 'Karla', 'Thomsen', 'karla.thomsen@example.dk', 'karla_t');
INSERT INTO public.customers VALUES (17, 'Aksel', 'Christensen', 'aksel.christensen@example.dk', 'aksel_c');
INSERT INTO public.customers VALUES (18, 'Nora', 'Poulsen', 'nora.poulsen@example.dk', 'nora_p');
INSERT INTO public.customers VALUES (19, 'Alfred', 'Knudsen', 'alfred.knudsen@example.dk', 'alfred_k');
INSERT INTO public.customers VALUES (20, 'Agnes', 'Andersen', 'agnes.andersen@example.dk', 'agnes_a');
INSERT INTO public.customers VALUES (21, 'Valdemar', 'Mortensen', 'valdemar.mortensen@example.dk', 'valdemar_m');
INSERT INTO public.customers VALUES (22, 'Astrid', 'Jacobsen', 'astrid.jacobsen@example.dk', 'astrid_j');
INSERT INTO public.customers VALUES (23, 'Malthe', 'Frederiksen', 'malthe.frederiksen@example.dk', 'malthe_f');
INSERT INTO public.customers VALUES (24, 'Mathilde', 'Nørgaard', 'mathilde.norgaard@example.dk', 'mathilde_n');
INSERT INTO public.customers VALUES (25, 'Carl', 'Vestergaard', 'carl.vestergaard@example.dk', 'carl_v');
INSERT INTO public.customers VALUES (26, 'Josefine', 'Dahl', 'josefine.dahl@example.dk', 'josefine_d');
INSERT INTO public.customers VALUES (27, 'August', 'Bak', 'august.bak@example.dk', 'august_b');
INSERT INTO public.customers VALUES (28, 'Maja', 'Krog', 'maja.krog@example.dk', 'maja_k');
INSERT INTO public.customers VALUES (29, 'Elias', 'Lind', 'elias.lind@example.dk', 'elias_l');
INSERT INTO public.customers VALUES (30, 'Anna', 'Dam', 'anna.dam@example.dk', 'anna_d');
INSERT INTO public.customers VALUES (31, 'Theo', 'Laursen', 'theo.laursen@example.dk', 'theo_l');
INSERT INTO public.customers VALUES (32, 'Victoria', 'Kjær', 'victoria.kjaer@example.dk', 'victoria_k');
INSERT INTO public.customers VALUES (33, 'Felix', 'Bach', 'felix.bach@example.dk', 'felix_b');
INSERT INTO public.customers VALUES (34, 'Olivia', 'Schultz', 'olivia.schultz@example.dk', 'olivia_s');
INSERT INTO public.customers VALUES (35, 'Arthur', 'Jepsen', 'arthur.jepsen@example.dk', 'arthur_j');
INSERT INTO public.customers VALUES (36, 'Laura', 'Dalgaard', 'laura.dalgaard@example.dk', 'laura_d');
INSERT INTO public.customers VALUES (37, 'Storm', 'Skov', 'storm.skov@example.dk', 'storm_s');
INSERT INTO public.customers VALUES (38, 'Asta', 'Bruun', 'asta.bruun@example.dk', 'asta_b');
INSERT INTO public.customers VALUES (39, 'Magnus', 'Østergaard', 'magnus.ostergaard@example.dk', 'magnus_o');
INSERT INTO public.customers VALUES (40, 'Filippa', 'Bjerre', 'filippa.bjerre@example.dk', 'filippa_b');
INSERT INTO public.customers VALUES (41, 'Anton', 'Ravn', 'anton.ravn@example.dk', 'anton_r');
INSERT INTO public.customers VALUES (42, 'Lily', 'Høj', 'lily.hoj@example.dk', 'lily_h');
INSERT INTO public.customers VALUES (43, 'Lukas', 'Kjeldsen', 'lukas.kjeldsen@example.dk', 'lukas_k');
INSERT INTO public.customers VALUES (44, 'Saga', 'Bæk', 'saga.baek@example.dk', 'saga_b');
INSERT INTO public.customers VALUES (45, 'Mikkel', 'Iversen', 'mikkel.iversen@example.dk', 'mikkel_i');
INSERT INTO public.customers VALUES (46, 'Alberte', 'Winther', 'alberte.winther@example.dk', 'alberte_w');
INSERT INTO public.customers VALUES (47, 'Sebastian', 'Friis', 'sebastian.friis@example.dk', 'sebastian_f');
INSERT INTO public.customers VALUES (48, 'Lea', 'Nygaard', 'lea.nygaard@example.dk', 'lea_n');
INSERT INTO public.customers VALUES (49, 'Mads', 'Buk', 'mads.buk@example.dk', 'mads_b');
INSERT INTO public.customers VALUES (51, 'Kasper', 'Kock', 'kasper.kock@example.dk', 'kasper_k');
INSERT INTO public.customers VALUES (2, 'navn', 'efternavn', 'ny@email.dk', 'nyt_brugernavn');
INSERT INTO public.customers VALUES (54, 'SM', 'Hansen', 'sheenathekitsune@gmail.com', 'SheenatheKitsune');
INSERT INTO public.customers VALUES (56, 'Emily', 'Nielsen', 'emily09@gmail.com', 'emily_n');
INSERT INTO public.customers VALUES (57, 'Helene', 'Smed', 'helenesmed@gmail.com', 'helenesmed');


--
-- TOC entry 3909 (class 0 OID 16655)
-- Dependencies: 220
-- Data for Name: films; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (7, 'Lion King', '1994-06-15', 88, 39, 'Young lion prince Simba must reclaim his rightful place as king.', 1, '/images/films/lion-king.jpeg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (14, 'The Age of Adaline', '2015-04-24', 112, 39, 'After a miraculous accident, a young woman stops aging for nearly eight decades.', 2, '/images/films/the-age-of-adaline.avif', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (15, '50 First Dates', '2004-02-13', 99, 39, 'A man tries to win over a woman with short-term memory loss every single day.', 2, '/images/films/50-first-dates.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (16, 'Big Hero 6', '2014-11-07', 102, 49, 'A young robotics prodigy and his inflatable healthcare companion uncover a dangerous plot.', 2, '/images/films/big-hero-6.webp', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (18, 'You''ve Got Mail', '1998-12-18', 119, 39, 'Two rival bookstore owners unknowingly fall in love through anonymous emails.', 2, '/images/films/youve-got-mail.jpeg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (19, 'K-Pop Demon Hunters', '2025-06-20', 96, 59, 'A chart-topping girl group leads a double life hunting demons between concerts.', 2, '/images/films/k-pop-demon-hunters.webp', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (20, 'Life of Pi', '2012-11-21', 127, 49, 'A young man survives a shipwreck adrift in the Pacific Ocean alongside a Bengal tiger.', 2, '/images/films/life-of-pi.jpeg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (21, 'Grease', '1978-06-16', 110, 39, 'A summer romance between Danny and Sandy is tested back at high school.', 2, '/images/films/grease.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (22, 'Groundhog Day', '1993-02-12', 101, 39, 'A cynical TV weatherman finds himself reliving the exact same day over and over.', 2, '/images/films/groundhog-day.webp', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (23, 'Howl''s Moving Castle', '2004-11-20', 119, 49, 'Cursed with an old body, a young hatmaker seeks help from the wizard Howl.', 2, '/images/films/howls-moving-castle.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (24, 'Mrs. Doubtfire', '1993-11-24', 125, 39, 'A divorced father poses as an elderly housekeeper to spend time with his children.', 2, '/images/films/mrs-doubtfire.jpeg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (25, 'Mulan', '1998-06-19', 88, 39, 'Mulan disguises herself as a male warrior to take her aging father''s place in the army.', 2, '/images/films/mulan.webp', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (26, 'Turner & Hooch', '1989-07-28', 97, 39, 'A neat-freak detective is forced to partner with a large, slobbering dog.', 2, '/images/films/turner-and-hooch.webp', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (27, 'Home Alone 2', '1992-11-20', 120, 39, 'Kevin ends up alone in New York City and crosses paths with two familiar burglars.', 2, '/images/films/home-alone-2.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (29, 'Your Name', '2016-08-26', 107, 49, 'Two teenagers living far apart mysteriously begin swapping bodies.', 2, '/images/films/your-name.webp', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (30, 'Spider-Man: Across the Spider-Verse', '2023-06-02', 140, 59, 'Miles Morales is catapulted across the multiverse alongside a team of Spider-People.', 2, '/images/films/spider-man-across-the-spider-verse.webp', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (31, 'Back to the Future', '1985-07-03', 116, 39, 'Marty McFly is accidentally sent 30 years into the past in a time-traveling DeLorean.', 2, '/images/films/back-to-the-future.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (32, 'Forrest Gump', '1994-07-06', 142, 39, 'A kind-hearted man witnesses and influences major historical events throughout his life.', 2, '/images/films/forrest-gump.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (33, 'Star Wars', '1977-05-25', 121, 39, 'A young farm boy is drawn into a galactic rebellion against a powerful empire.', 2, '/images/films/star-wars.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (34, 'Interstellar', '2014-11-07', 169, 49, 'A team of explorers travels through a wormhole in search of a new home for humanity.', 3, '/images/films/interstellar.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (35, 'Whiplash', '2014-10-10', 107, 49, 'An ambitious jazz drummer is pushed to the brink by an abusive conservatory instructor.', 3, '/images/films/whiplash.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (36, 'Avatar: The Way of Water', '2022-12-16', 192, 59, 'Jake Sully and Neytiri must protect their family across the oceans of Pandora.', 3, '/images/films/avatar-the-way-of-water.jpeg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (37, 'Back to Black', '2024-04-12', 122, 59, 'The story of Amy Winehouse''s rise to fame and the making of her landmark album.', 3, '/images/films/back-to-black.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (38, 'Passengers', '2016-12-21', 116, 49, 'Two passengers wake up 90 years early during an interstellar voyage to a distant colony.', 3, '/images/films/passengers.webp', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (39, 'Cruella', '2021-05-28', 134, 49, 'An ambitious young designer makes her mark on 1970s London punk fashion.', 3, '/images/films/cruella.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (40, 'Meet the Parents', '2000-10-06', 108, 39, 'A weekend trip to meet his girlfriend''s parents turns into a series of disasters.', 3, '/images/films/meet-the-parents.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (41, 'Million Dollar Baby', '2004-12-15', 132, 39, 'A veteran boxing trainer reluctantly agrees to coach a determined amateur fighter.', 3, '/images/films/million-dollar-baby.avif', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (42, 'Ghost', '1990-07-13', 127, 39, 'After being murdered, a man''s spirit tries to warn his girlfriend of impending danger.', 3, '/images/films/ghost.webp', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (43, 'As Good As It Gets', '1997-12-25', 139, 39, 'An obsessive-compulsive author forms an unexpected bond with a waitress and his neighbor.', 3, '/images/films/as-good-as-it-gets.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (44, 'Mean Girls', '2004-04-30', 97, 39, 'Cady Heron navigates the cutthroat social cliques of an American high school.', 3, '/images/films/mean-girls.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (46, 'Dirty Dancing', '1987-08-21', 100, 39, 'At a summer resort, Frances falls for the camp''s seasoned dance instructor.', 3, '/images/films/dirty-dancing.webp', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (47, 'Cast Away', '2000-12-22', 143, 39, 'After a plane crash, a man must survive alone on a deserted island for years.', 3, '/images/films/cast-away.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (48, 'Life Is Beautiful', '1997-12-20', 116, 39, 'A father uses humor and imagination to shield his young son from the horrors of a prison camp.', 3, '/images/films/life-is-beautiful.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (28, 'Saving Mr. Banks', '2013-12-13', 125, 39, 'Negotiations over the film rights to Mary Poppins uncover painful childhood memories.', 5, '/images/films/saving-mr-banks.webp', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (1, 'Hannah Montana: The Movie', '2009-04-10', 102, 39, 'Miley returns to her Tennessee hometown to reconnect with her roots.', 1, '/images/films/hannah-montana-the-movie.webp', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (2, 'Anastasia', '1997-11-21', 94, 39, 'An amnesiac young woman journeys to Paris in search of her true family.', 1, '/images/films/anastasia.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (3, 'Hachiko', '2009-06-13', 93, 39, 'A devoted dog waits at a train station every day for his owner to return.', 1, '/images/films/hachiko.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (4, 'Tangled', '2010-11-24', 100, 39, 'Rapunzel leaves her secluded tower for the first time with an unlikely outlaw guide.', 1, '/images/films/tangled.jpeg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (5, 'The Parent Trap', '1998-07-29', 128, 39, 'Identical twins separated at birth meet at summer camp and scheme to reunite their parents.', 1, '/images/films/the-parent-trap.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (6, 'Ratatouille', '2007-06-29', 111, 39, 'A rat with an extraordinary sense of taste dreams of becoming a Parisian chef.', 1, '/images/films/ratatouille.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (8, 'The Little Mermaid', '1989-11-17', 83, 39, 'A mermaid princess makes a risky bargain to experience life on land.', 1, '/images/films/the-little-mermaid.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (9, 'Cinderella', '1950-02-15', 74, 39, 'With help from her fairy godmother, a young woman attends the royal ball.', 1, '/images/films/cinderella.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (10, 'Dumbo', '1941-10-23', 64, 39, 'A young circus elephant with oversized ears discovers he can fly.', 1, '/images/films/dumbo.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (11, 'Mary Poppins', '1964-08-27', 139, 39, 'A magical nanny transforms the lives of the Banks family in Edwardian London.', 1, '/images/films/mary-poppins.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (12, 'WALL-E', '2008-06-27', 98, 39, 'A small waste-collecting robot on an abandoned Earth discovers a new purpose in space.', 1, '/images/films/wall-e.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (13, 'She''s the Man', '2006-03-17', 105, 39, 'Viola disguises herself as her twin brother to join the boys'' soccer team.', 2, '/images/films/shes-the-man.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (17, 'Big', '1988-06-03', 104, 39, 'A carnival wish transforms a 12-year-old boy into an adult overnight.', 2, '/images/films/big.jpeg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (45, 'Michael', '2026-04-24', 145, 59, 'Follow the extraordinary journey of Michael Jackson, from his early days as the young prodigy leading the Jackson 5 to his rise as the undisputed King of Pop. Directed by Antoine Fuqua and starring Jaafar Jackson in his feature debut, the biographical drama captures both his life off-stage and the iconic performances that defined his early solo career.', 3, '/images/films/michael.webp', 'English', '/videos/demo-film.mp4', 'https://www.youtube.com/embed/3zOLzsbOleM');
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (49, 'Titanic', '1997-12-19', 195, 49, 'A young romance unfolds aboard the ill-fated maiden voyage of the RMS Titanic.', 3, '/images/films/titanic.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (50, 'The Hunger Games: The Ballad of Songbirds & Snakes', '2023-11-17', 157, 59, 'A young Coriolanus Snow becomes a mentor during the tenth annual Hunger Games.', 3, '/images/films/the-hunger-games-the-ballad-of-songbirds-and-snakes.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (51, 'Pearl Harbor', '2001-05-25', 183, 49, 'Friendship and romance are tested during the attack on Pearl Harbor.', 3, '/images/films/pearl-harbor.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (52, 'Avengers: Endgame', '2019-04-26', 181, 49, 'The surviving heroes assemble for one final attempt to undo the devastation.', 3, '/images/films/avengers-endgame.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (53, 'Spider-Man: Far From Home', '2019-07-02', 129, 49, 'Peter Parker goes on a European school trip only to face new elemental threats.', 3, '/images/films/spider-man-far-from-home.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (54, 'Jurassic Park', '1993-06-11', 127, 49, 'A theme park populated by cloned dinosaurs suffers a catastrophic security breakdown.', 3, '/images/films/jurassic-park.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (55, 'The Lord of the Rings: The Return of the King', '2003-12-17', 201, 49, 'The final battle for Middle-earth begins as the One Ring approaches Mount Doom.', 3, '/images/films/the-lord-of-the-rings-the-return-of-the-king.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (56, 'X-Men', '2000-07-14', 104, 39, 'Young mutants with extraordinary abilities are sheltered at a school while society fears them.', 3, '/images/films/x-men.jpeg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (57, 'Divergent', '2014-03-21', 139, 49, 'In a divided society, Tris discovers she does not fit into any single faction.', 3, '/images/films/divergent.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (58, 'The Maze Runner', '2014-09-19', 113, 49, 'A group of teenagers must find their way out of a dangerous, ever-changing maze.', 3, '/images/films/the-maze-runner.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (59, 'Project Hail Mary', '2026-03-20', 150, 59, 'An astronaut wakes up alone on a spacecraft on a mission to save Earth.', 3, '/images/films/project-hail-mary.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (60, 'The Hunger Games', '2012-03-23', 142, 49, 'Katniss Everdeen volunteers for a televised fight to the death in a dystopian society.', 3, '/images/films/the-hunger-games.avif', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (61, 'Blue Exorcist: The Movie', '2012-12-28', 88, 39, 'Rin and Yukio must battle an ancient demon during a festival in Kyoto.', 3, '/images/films/blue-exorcist-the-movie.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (62, 'True Lies', '1994-07-15', 141, 39, 'A secret agent struggles to keep his dangerous double life hidden from his family.', 4, '/images/films/true-lies.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (63, 'Secret Window', '2004-03-12', 96, 39, 'A writer at a remote cabin is stalked by a stranger accusing him of plagiarism.', 4, '/images/films/secret-window.jpeg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (64, 'Parasite', '2019-05-30', 132, 49, 'A struggling family infiltrates a wealthy household with unforeseen consequences.', 4, '/images/films/parasite.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (65, 'The Talented Mr. Ripley', '1999-12-25', 139, 39, 'Tom Ripley spirals into deceit and stolen identities in 1950s Italy.', 4, '/images/films/the-talented-mr-ripley.avif', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (66, 'Deadpool & Wolverine', '2024-07-26', 128, 59, 'Wade Wilson teams up with a reluctant Wolverine on a high-stakes mission.', 4, '/images/films/deadpool-and-wolverine.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (67, 'Joker', '2019-10-04', 122, 49, 'An isolated comedian in Gotham City descends into madness and chaos.', 4, '/images/films/joker.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (68, 'Terminator 2: Judgment Day', '1991-07-03', 137, 49, 'A reprogrammed cyborg is sent back in time to protect the future leader of the resistance.', 4, '/images/films/terminator-2-judgment-day.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (69, 'Alien', '1979-05-25', 117, 49, 'The crew of a commercial spaceship encounters a deadly extraterrestrial lifeform.', 4, '/images/films/alien.jpg', 'English', '/videos/demo-film.mp4', NULL);
INSERT INTO public.films OVERRIDING SYSTEM VALUE VALUES (72, 'Sunrise On The Reaping', '2026-11-20', 158, 59, 'Twenty-four years before Katniss Everdeen volunteers, sixteen-year-old Haymitch Abernathy is torn from District 12 to compete in the brutal 50th Hunger Games, where the Capitol demands double the tributes. Outnumbered in a lethal new arena, he must navigate deadly alliances, ruthless enemies, and President Snow''s propaganda to survive.', 4, '/images/films/sunrise-on-the-reaping.jpg', 'English', '/videos/demo-film.mp4', 'https://www.youtube.com/embed/fS35YSjopjE?si=ChVV62bFydvGJOyu');


--
-- TOC entry 3921 (class 0 OID 16786)
-- Dependencies: 232
-- Data for Name: films_actors; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.films_actors VALUES (1, 65);
INSERT INTO public.films_actors VALUES (3, 46);
INSERT INTO public.films_actors VALUES (4, 32);
INSERT INTO public.films_actors VALUES (4, 31);
INSERT INTO public.films_actors VALUES (5, 44);
INSERT INTO public.films_actors VALUES (6, 24);
INSERT INTO public.films_actors VALUES (11, 20);
INSERT INTO public.films_actors VALUES (13, 67);
INSERT INTO public.films_actors VALUES (14, 66);
INSERT INTO public.films_actors VALUES (15, 56);
INSERT INTO public.films_actors VALUES (15, 55);
INSERT INTO public.films_actors VALUES (17, 10);
INSERT INTO public.films_actors VALUES (18, 47);
INSERT INTO public.films_actors VALUES (18, 10);
INSERT INTO public.films_actors VALUES (20, 39);
INSERT INTO public.films_actors VALUES (21, 36);
INSERT INTO public.films_actors VALUES (21, 35);
INSERT INTO public.films_actors VALUES (22, 34);
INSERT INTO public.films_actors VALUES (22, 33);
INSERT INTO public.films_actors VALUES (24, 29);
INSERT INTO public.films_actors VALUES (26, 10);
INSERT INTO public.films_actors VALUES (27, 23);
INSERT INTO public.films_actors VALUES (28, 21);
INSERT INTO public.films_actors VALUES (28, 10);
INSERT INTO public.films_actors VALUES (29, 15);
INSERT INTO public.films_actors VALUES (30, 14);
INSERT INTO public.films_actors VALUES (30, 13);
INSERT INTO public.films_actors VALUES (31, 12);
INSERT INTO public.films_actors VALUES (32, 10);
INSERT INTO public.films_actors VALUES (33, 3);
INSERT INTO public.films_actors VALUES (33, 2);
INSERT INTO public.films_actors VALUES (35, 64);
INSERT INTO public.films_actors VALUES (35, 63);
INSERT INTO public.films_actors VALUES (36, 62);
INSERT INTO public.films_actors VALUES (36, 61);
INSERT INTO public.films_actors VALUES (37, 60);
INSERT INTO public.films_actors VALUES (38, 59);
INSERT INTO public.films_actors VALUES (38, 1);
INSERT INTO public.films_actors VALUES (39, 57);
INSERT INTO public.films_actors VALUES (40, 54);
INSERT INTO public.films_actors VALUES (40, 26);
INSERT INTO public.films_actors VALUES (43, 49);
INSERT INTO public.films_actors VALUES (43, 48);
INSERT INTO public.films_actors VALUES (44, 45);
INSERT INTO public.films_actors VALUES (44, 44);
INSERT INTO public.films_actors VALUES (46, 38);
INSERT INTO public.films_actors VALUES (46, 37);
INSERT INTO public.films_actors VALUES (47, 10);
INSERT INTO public.films_actors VALUES (48, 30);
INSERT INTO public.films_actors VALUES (49, 28);
INSERT INTO public.films_actors VALUES (49, 27);
INSERT INTO public.films_actors VALUES (52, 26);
INSERT INTO public.films_actors VALUES (52, 25);
INSERT INTO public.films_actors VALUES (53, 25);
INSERT INTO public.films_actors VALUES (54, 19);
INSERT INTO public.films_actors VALUES (54, 18);
INSERT INTO public.films_actors VALUES (54, 17);
INSERT INTO public.films_actors VALUES (55, 9);
INSERT INTO public.films_actors VALUES (55, 8);
INSERT INTO public.films_actors VALUES (56, 7);
INSERT INTO public.films_actors VALUES (57, 6);
INSERT INTO public.films_actors VALUES (58, 5);
INSERT INTO public.films_actors VALUES (60, 1);
INSERT INTO public.films_actors VALUES (62, 11);
INSERT INTO public.films_actors VALUES (63, 50);
INSERT INTO public.films_actors VALUES (64, 43);
INSERT INTO public.films_actors VALUES (64, 42);
INSERT INTO public.films_actors VALUES (65, 41);
INSERT INTO public.films_actors VALUES (65, 40);
INSERT INTO public.films_actors VALUES (66, 22);
INSERT INTO public.films_actors VALUES (66, 7);
INSERT INTO public.films_actors VALUES (67, 16);
INSERT INTO public.films_actors VALUES (68, 11);
INSERT INTO public.films_actors VALUES (69, 4);
INSERT INTO public.films_actors VALUES (61, 68);
INSERT INTO public.films_actors VALUES (72, 69);
INSERT INTO public.films_actors VALUES (72, 70);
INSERT INTO public.films_actors VALUES (45, 71);


--
-- TOC entry 3920 (class 0 OID 16768)
-- Dependencies: 231
-- Data for Name: films_genres; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.films_genres VALUES (38, 1);
INSERT INTO public.films_genres VALUES (62, 1);
INSERT INTO public.films_genres VALUES (42, 1);
INSERT INTO public.films_genres VALUES (63, 1);
INSERT INTO public.films_genres VALUES (65, 1);
INSERT INTO public.films_genres VALUES (14, 2);
INSERT INTO public.films_genres VALUES (1, 2);
INSERT INTO public.films_genres VALUES (2, 2);
INSERT INTO public.films_genres VALUES (38, 2);
INSERT INTO public.films_genres VALUES (15, 2);
INSERT INTO public.films_genres VALUES (42, 2);
INSERT INTO public.films_genres VALUES (17, 2);
INSERT INTO public.films_genres VALUES (43, 2);
INSERT INTO public.films_genres VALUES (46, 2);
INSERT INTO public.films_genres VALUES (21, 2);
INSERT INTO public.films_genres VALUES (22, 2);
INSERT INTO public.films_genres VALUES (47, 2);
INSERT INTO public.films_genres VALUES (4, 2);
INSERT INTO public.films_genres VALUES (49, 2);
INSERT INTO public.films_genres VALUES (5, 2);
INSERT INTO public.films_genres VALUES (8, 2);
INSERT INTO public.films_genres VALUES (9, 2);
INSERT INTO public.films_genres VALUES (32, 2);
INSERT INTO public.films_genres VALUES (51, 4);
INSERT INTO public.films_genres VALUES (66, 4);
INSERT INTO public.films_genres VALUES (10, 4);
INSERT INTO public.films_genres VALUES (1, 8);
INSERT INTO public.films_genres VALUES (62, 8);
INSERT INTO public.films_genres VALUES (39, 8);
INSERT INTO public.films_genres VALUES (15, 8);
INSERT INTO public.films_genres VALUES (40, 8);
INSERT INTO public.films_genres VALUES (16, 8);
INSERT INTO public.films_genres VALUES (17, 8);
INSERT INTO public.films_genres VALUES (43, 8);
INSERT INTO public.films_genres VALUES (44, 8);
INSERT INTO public.films_genres VALUES (22, 8);
INSERT INTO public.films_genres VALUES (24, 8);
INSERT INTO public.films_genres VALUES (5, 8);
INSERT INTO public.films_genres VALUES (26, 8);
INSERT INTO public.films_genres VALUES (6, 8);
INSERT INTO public.films_genres VALUES (27, 8);
INSERT INTO public.films_genres VALUES (54, 9);
INSERT INTO public.films_genres VALUES (56, 9);
INSERT INTO public.films_genres VALUES (69, 9);
INSERT INTO public.films_genres VALUES (59, 9);
INSERT INTO public.films_genres VALUES (33, 9);
INSERT INTO public.films_genres VALUES (29, 10);
INSERT INTO public.films_genres VALUES (61, 10);
INSERT INTO public.films_genres VALUES (2, 11);
INSERT INTO public.films_genres VALUES (16, 11);
INSERT INTO public.films_genres VALUES (19, 11);
INSERT INTO public.films_genres VALUES (4, 11);
INSERT INTO public.films_genres VALUES (6, 11);
INSERT INTO public.films_genres VALUES (7, 11);
INSERT INTO public.films_genres VALUES (8, 11);
INSERT INTO public.films_genres VALUES (9, 11);
INSERT INTO public.films_genres VALUES (29, 11);
INSERT INTO public.films_genres VALUES (12, 11);
INSERT INTO public.films_genres VALUES (14, 12);
INSERT INTO public.films_genres VALUES (2, 12);
INSERT INTO public.films_genres VALUES (36, 12);
INSERT INTO public.films_genres VALUES (42, 12);
INSERT INTO public.films_genres VALUES (17, 12);
INSERT INTO public.films_genres VALUES (19, 12);
INSERT INTO public.films_genres VALUES (20, 12);
INSERT INTO public.films_genres VALUES (22, 12);
INSERT INTO public.films_genres VALUES (4, 12);
INSERT INTO public.films_genres VALUES (11, 12);
INSERT INTO public.films_genres VALUES (33, 12);
INSERT INTO public.films_genres VALUES (36, 13);
INSERT INTO public.films_genres VALUES (62, 13);
INSERT INTO public.films_genres VALUES (68, 13);
INSERT INTO public.films_genres VALUES (57, 13);
INSERT INTO public.films_genres VALUES (33, 13);
INSERT INTO public.films_genres VALUES (19, 14);
INSERT INTO public.films_genres VALUES (21, 14);
INSERT INTO public.films_genres VALUES (4, 14);
INSERT INTO public.films_genres VALUES (11, 14);
INSERT INTO public.films_genres VALUES (28, 15);
INSERT INTO public.films_genres VALUES (63, 16);
INSERT INTO public.films_genres VALUES (57, 16);
INSERT INTO public.films_genres VALUES (39, 17);
INSERT INTO public.films_genres VALUES (16, 17);
INSERT INTO public.films_genres VALUES (65, 17);
INSERT INTO public.films_genres VALUES (48, 18);
INSERT INTO public.films_genres VALUES (66, 20);
INSERT INTO public.films_genres VALUES (62, 21);
INSERT INTO public.films_genres VALUES (41, 22);
INSERT INTO public.films_genres VALUES (61, 23);
INSERT INTO public.films_genres VALUES (57, 24);
INSERT INTO public.films_genres VALUES (62, 25);
INSERT INTO public.films_genres VALUES (1, 26);
INSERT INTO public.films_genres VALUES (17, 26);
INSERT INTO public.films_genres VALUES (45, 26);
INSERT INTO public.films_genres VALUES (46, 26);
INSERT INTO public.films_genres VALUES (7, 26);
INSERT INTO public.films_genres VALUES (26, 27);
INSERT INTO public.films_genres VALUES (61, 28);
INSERT INTO public.films_genres VALUES (61, 29);
INSERT INTO public.films_genres VALUES (29, 30);
INSERT INTO public.films_genres VALUES (61, 30);
INSERT INTO public.films_genres VALUES (20, 33);
INSERT INTO public.films_genres VALUES (47, 33);
INSERT INTO public.films_genres VALUES (50, 33);
INSERT INTO public.films_genres VALUES (57, 34);
INSERT INTO public.films_genres VALUES (69, 35);
INSERT INTO public.films_genres VALUES (59, 35);
INSERT INTO public.films_genres VALUES (33, 35);
INSERT INTO public.films_genres VALUES (49, 36);
INSERT INTO public.films_genres VALUES (12, 36);
INSERT INTO public.films_genres VALUES (30, 36);
INSERT INTO public.films_genres VALUES (55, 36);
INSERT INTO public.films_genres VALUES (59, 36);
INSERT INTO public.films_genres VALUES (33, 36);
INSERT INTO public.films_genres VALUES (34, 37);
INSERT INTO public.films_genres VALUES (2, 37);
INSERT INTO public.films_genres VALUES (36, 37);
INSERT INTO public.films_genres VALUES (39, 37);
INSERT INTO public.films_genres VALUES (16, 37);
INSERT INTO public.films_genres VALUES (20, 37);
INSERT INTO public.films_genres VALUES (47, 37);
INSERT INTO public.films_genres VALUES (4, 37);
INSERT INTO public.films_genres VALUES (54, 37);
INSERT INTO public.films_genres VALUES (12, 37);
INSERT INTO public.films_genres VALUES (55, 37);
INSERT INTO public.films_genres VALUES (57, 37);
INSERT INTO public.films_genres VALUES (59, 37);
INSERT INTO public.films_genres VALUES (69, 38);
INSERT INTO public.films_genres VALUES (69, 39);
INSERT INTO public.films_genres VALUES (69, 40);
INSERT INTO public.films_genres VALUES (69, 41);
INSERT INTO public.films_genres VALUES (14, 44);
INSERT INTO public.films_genres VALUES (1, 44);
INSERT INTO public.films_genres VALUES (35, 44);
INSERT INTO public.films_genres VALUES (37, 44);
INSERT INTO public.films_genres VALUES (38, 44);
INSERT INTO public.films_genres VALUES (39, 44);
INSERT INTO public.films_genres VALUES (15, 44);
INSERT INTO public.films_genres VALUES (41, 44);
INSERT INTO public.films_genres VALUES (42, 44);
INSERT INTO public.films_genres VALUES (16, 44);
INSERT INTO public.films_genres VALUES (63, 44);
INSERT INTO public.films_genres VALUES (17, 44);
INSERT INTO public.films_genres VALUES (43, 44);
INSERT INTO public.films_genres VALUES (3, 44);
INSERT INTO public.films_genres VALUES (64, 44);
INSERT INTO public.films_genres VALUES (65, 44);
INSERT INTO public.films_genres VALUES (20, 44);
INSERT INTO public.films_genres VALUES (22, 44);
INSERT INTO public.films_genres VALUES (47, 44);
INSERT INTO public.films_genres VALUES (48, 44);
INSERT INTO public.films_genres VALUES (24, 44);
INSERT INTO public.films_genres VALUES (49, 44);
INSERT INTO public.films_genres VALUES (51, 44);
INSERT INTO public.films_genres VALUES (28, 44);
INSERT INTO public.films_genres VALUES (67, 44);
INSERT INTO public.films_genres VALUES (32, 44);
INSERT INTO public.films_genres VALUES (57, 44);
INSERT INTO public.films_genres VALUES (30, 45);
INSERT INTO public.films_genres VALUES (56, 45);
INSERT INTO public.films_genres VALUES (16, 47);
INSERT INTO public.films_genres VALUES (19, 47);
INSERT INTO public.films_genres VALUES (30, 47);
INSERT INTO public.films_genres VALUES (56, 47);
INSERT INTO public.films_genres VALUES (25, 49);
INSERT INTO public.films_genres VALUES (41, 52);
INSERT INTO public.films_genres VALUES (48, 52);
INSERT INTO public.films_genres VALUES (49, 52);
INSERT INTO public.films_genres VALUES (67, 52);
INSERT INTO public.films_genres VALUES (55, 52);
INSERT INTO public.films_genres VALUES (68, 56);
INSERT INTO public.films_genres VALUES (30, 57);
INSERT INTO public.films_genres VALUES (1, 59);
INSERT INTO public.films_genres VALUES (2, 59);
INSERT INTO public.films_genres VALUES (16, 59);
INSERT INTO public.films_genres VALUES (3, 59);
INSERT INTO public.films_genres VALUES (20, 59);
INSERT INTO public.films_genres VALUES (24, 59);
INSERT INTO public.films_genres VALUES (12, 59);
INSERT INTO public.films_genres VALUES (29, 61);
INSERT INTO public.films_genres VALUES (49, 66);
INSERT INTO public.films_genres VALUES (4, 70);
INSERT INTO public.films_genres VALUES (64, 73);
INSERT INTO public.films_genres VALUES (37, 74);
INSERT INTO public.films_genres VALUES (45, 74);
INSERT INTO public.films_genres VALUES (37, 76);
INSERT INTO public.films_genres VALUES (45, 76);
INSERT INTO public.films_genres VALUES (1, 77);
INSERT INTO public.films_genres VALUES (35, 77);
INSERT INTO public.films_genres VALUES (37, 77);
INSERT INTO public.films_genres VALUES (45, 77);
INSERT INTO public.films_genres VALUES (19, 78);
INSERT INTO public.films_genres VALUES (44, 79);
INSERT INTO public.films_genres VALUES (29, 81);
INSERT INTO public.films_genres VALUES (63, 82);
INSERT INTO public.films_genres VALUES (41, 85);
INSERT INTO public.films_genres VALUES (40, 86);
INSERT INTO public.films_genres VALUES (39, 87);
INSERT INTO public.films_genres VALUES (48, 89);
INSERT INTO public.films_genres VALUES (72, 13);


--
-- TOC entry 3919 (class 0 OID 16760)
-- Dependencies: 230
-- Data for Name: genres; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.genres VALUES (1, 'Thriller');
INSERT INTO public.genres VALUES (2, 'Romance');
INSERT INTO public.genres VALUES (3, 'Dark romance');
INSERT INTO public.genres VALUES (4, 'Action & adventure');
INSERT INTO public.genres VALUES (5, 'Horror');
INSERT INTO public.genres VALUES (6, 'Psychological thriller');
INSERT INTO public.genres VALUES (7, 'Romantic comedy');
INSERT INTO public.genres VALUES (8, 'Comedy');
INSERT INTO public.genres VALUES (9, 'Sci-fi');
INSERT INTO public.genres VALUES (10, 'Anime');
INSERT INTO public.genres VALUES (11, 'Animation');
INSERT INTO public.genres VALUES (12, 'Fantasy');
INSERT INTO public.genres VALUES (13, 'Action');
INSERT INTO public.genres VALUES (14, 'Musical');
INSERT INTO public.genres VALUES (15, 'Historical');
INSERT INTO public.genres VALUES (16, 'Mystery');
INSERT INTO public.genres VALUES (17, 'Crime');
INSERT INTO public.genres VALUES (18, 'War');
INSERT INTO public.genres VALUES (19, 'Dark comedy');
INSERT INTO public.genres VALUES (20, 'Superheroes');
INSERT INTO public.genres VALUES (21, 'Parody');
INSERT INTO public.genres VALUES (22, 'Sport');
INSERT INTO public.genres VALUES (23, 'Dark fantasy');
INSERT INTO public.genres VALUES (24, 'Teen drama');
INSERT INTO public.genres VALUES (25, 'Spy');
INSERT INTO public.genres VALUES (26, 'Coming of age');
INSERT INTO public.genres VALUES (27, 'Friendship');
INSERT INTO public.genres VALUES (28, 'Supernatural fantasy');
INSERT INTO public.genres VALUES (29, 'Teen fantasy');
INSERT INTO public.genres VALUES (30, 'Japanese');
INSERT INTO public.genres VALUES (31, 'Dystopian sci-fi');
INSERT INTO public.genres VALUES (32, 'One-person army action');
INSERT INTO public.genres VALUES (33, 'Survival');
INSERT INTO public.genres VALUES (34, 'Teen adventure');
INSERT INTO public.genres VALUES (35, 'Space sci-fi');
INSERT INTO public.genres VALUES (36, 'Epic');
INSERT INTO public.genres VALUES (37, 'Adventure');
INSERT INTO public.genres VALUES (38, 'Cyberpunk');
INSERT INTO public.genres VALUES (39, 'Monster horror');
INSERT INTO public.genres VALUES (40, 'Alien');
INSERT INTO public.genres VALUES (41, 'Alien invasion');
INSERT INTO public.genres VALUES (42, 'Suspense mystery');
INSERT INTO public.genres VALUES (43, 'Urban adventure');
INSERT INTO public.genres VALUES (44, 'Drama');
INSERT INTO public.genres VALUES (45, 'Marvel');
INSERT INTO public.genres VALUES (46, 'Political drama');
INSERT INTO public.genres VALUES (47, 'Superhero');
INSERT INTO public.genres VALUES (48, 'Action epic');
INSERT INTO public.genres VALUES (49, 'Adventure epic');
INSERT INTO public.genres VALUES (50, 'Fantasy epic');
INSERT INTO public.genres VALUES (51, 'Mountain adventure');
INSERT INTO public.genres VALUES (52, 'Tragedy');
INSERT INTO public.genres VALUES (53, 'Period drama');
INSERT INTO public.genres VALUES (54, 'Romantic epic');
INSERT INTO public.genres VALUES (55, 'Tragic romance');
INSERT INTO public.genres VALUES (56, 'Time travel');
INSERT INTO public.genres VALUES (57, 'Computer animation');
INSERT INTO public.genres VALUES (58, 'Sci-fi epic');
INSERT INTO public.genres VALUES (59, 'Family');
INSERT INTO public.genres VALUES (60, 'Psychological drama');
INSERT INTO public.genres VALUES (61, 'Adult animation');
INSERT INTO public.genres VALUES (62, 'Dc');
INSERT INTO public.genres VALUES (63, 'Psychology thriller');
INSERT INTO public.genres VALUES (64, 'Jungle adventure');
INSERT INTO public.genres VALUES (65, 'Dinosaur adventure');
INSERT INTO public.genres VALUES (66, 'Disaster');
INSERT INTO public.genres VALUES (67, 'Psychological horror');
INSERT INTO public.genres VALUES (68, 'Fairy tale');
INSERT INTO public.genres VALUES (69, 'Feel-good romance');
INSERT INTO public.genres VALUES (70, 'Teen comedy');
INSERT INTO public.genres VALUES (71, 'Teen romance');
INSERT INTO public.genres VALUES (72, 'Serial killer');
INSERT INTO public.genres VALUES (73, 'Korean');
INSERT INTO public.genres VALUES (74, 'Docudrama');
INSERT INTO public.genres VALUES (75, 'Showbiz drama');
INSERT INTO public.genres VALUES (76, 'Biography');
INSERT INTO public.genres VALUES (77, 'Music');
INSERT INTO public.genres VALUES (78, 'Concert');
INSERT INTO public.genres VALUES (79, 'Satire');
INSERT INTO public.genres VALUES (80, 'Animal adventure');
INSERT INTO public.genres VALUES (81, 'Shojo');
INSERT INTO public.genres VALUES (82, 'Whodunnit');
INSERT INTO public.genres VALUES (83, 'Artificial intelligence');
INSERT INTO public.genres VALUES (84, 'Dark romance');
INSERT INTO public.genres VALUES (85, 'Boxing');
INSERT INTO public.genres VALUES (86, 'Farce');
INSERT INTO public.genres VALUES (87, 'Caper');
INSERT INTO public.genres VALUES (88, 'Political thriller');
INSERT INTO public.genres VALUES (89, 'Italian');
INSERT INTO public.genres VALUES (90, 'Soccer');


--
-- TOC entry 3917 (class 0 OID 16736)
-- Dependencies: 228
-- Data for Name: rentals; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.rentals VALUES (4, 4, 49, '2026-11-10 17:00:00+01', '2026-11-11 17:00:00+01', '2026-11-11 00:00:00+01');
INSERT INTO public.rentals VALUES (5, 5, 64, '2026-12-04 15:00:00+01', '2026-12-05 15:00:00+01', NULL);
INSERT INTO public.rentals VALUES (6, 6, 34, '2026-12-03 21:00:00+01', '2026-12-04 21:00:00+01', NULL);
INSERT INTO public.rentals VALUES (7, 7, 32, '2026-11-15 14:00:00+01', '2026-11-16 14:00:00+01', '2026-11-16 00:00:00+01');
INSERT INTO public.rentals VALUES (9, 9, 6, '2026-11-25 13:00:00+01', '2026-11-26 13:00:00+01', '2026-11-26 00:00:00+01');
INSERT INTO public.rentals VALUES (10, 10, 52, '2026-12-04 16:15:00+01', '2026-12-05 16:15:00+01', NULL);
INSERT INTO public.rentals VALUES (12, 2, 1, '2026-12-10 01:36:58.832758+01', '2026-12-11 01:36:58.832758+01', NULL);
INSERT INTO public.rentals VALUES (14, 2, 3, '2026-12-10 01:42:21.248924+01', '2026-12-11 01:42:21.248924+01', NULL);
INSERT INTO public.rentals VALUES (15, 2, 4, '2026-12-10 01:42:25.684917+01', '2026-12-11 01:42:25.684917+01', NULL);
INSERT INTO public.rentals VALUES (16, 2, 5, '2026-12-10 01:42:37.556307+01', '2026-12-11 01:42:37.556307+01', NULL);
INSERT INTO public.rentals VALUES (3, 3, 60, '2026-12-03 19:30:00+01', '2026-12-04 19:30:00+01', '2026-12-04 19:30:00+01');
INSERT INTO public.rentals VALUES (18, 9, 7, '2026-12-11 08:47:07.798545+01', '2026-12-12 08:47:07.798545+01', NULL);
INSERT INTO public.rentals VALUES (17, 3, 6, '2026-12-10 01:43:35.543207+01', '2026-12-11 01:43:35.543207+01', '2026-12-11 01:43:35.543207+01');
INSERT INTO public.rentals VALUES (19, 3, 45, '2026-12-15 16:22:16.520393+01', '2026-12-16 16:22:16.520393+01', NULL);
INSERT INTO public.rentals VALUES (20, 3, 72, '2026-12-15 20:12:36.568978+01', '2026-12-16 20:12:36.568978+01', NULL);
INSERT INTO public.rentals VALUES (21, 3, 59, '2026-12-15 20:12:41.940038+01', '2026-12-16 20:12:41.940038+01', NULL);
INSERT INTO public.rentals VALUES (22, 3, 38, '2026-12-15 20:12:46.786809+01', '2026-12-16 20:12:46.786809+01', NULL);
INSERT INTO public.rentals VALUES (23, 3, 19, '2026-12-15 20:12:49.922882+01', '2026-12-16 20:12:49.922882+01', NULL);
INSERT INTO public.rentals VALUES (24, 4, 72, '2026-12-15 20:36:57.820345+01', '2026-12-16 20:36:57.820345+01', NULL);
INSERT INTO public.rentals VALUES (25, 4, 59, '2026-12-15 20:37:11.834291+01', '2026-12-16 20:37:11.834291+01', NULL);
INSERT INTO public.rentals VALUES (8, 8, 54, '2026-12-04 10:30:00+01', '2026-12-05 10:30:00+01', '2026-12-05 10:30:00+01');
INSERT INTO public.rentals VALUES (13, 2, 2, '2026-12-10 01:42:15.845184+01', '2026-12-15 21:54:48.308968+01', NULL);
INSERT INTO public.rentals VALUES (26, 13, 72, '2026-12-15 21:37:08.649541+01', '2026-12-15 21:58:11.682441+01', '2026-12-15 21:58:11.682441+01');
INSERT INTO public.rentals VALUES (27, 13, 72, '2026-12-15 23:09:23.806336+01', '2026-12-16 23:09:23.806336+01', NULL);
INSERT INTO public.rentals VALUES (28, 13, 45, '2026-12-15 23:09:34.904628+01', '2026-12-16 23:09:34.904628+01', NULL);
INSERT INTO public.rentals VALUES (29, 12, 59, '2026-12-16 00:10:37.773759+01', '2026-12-17 00:10:37.773759+01', NULL);
INSERT INTO public.rentals VALUES (30, 54, 61, '2026-12-16 00:48:48.694974+01', '2026-12-17 00:48:48.694974+01', NULL);
INSERT INTO public.rentals VALUES (31, 56, 45, '2026-12-16 01:00:11.157317+01', '2026-12-17 01:00:11.157317+01', NULL);
INSERT INTO public.rentals VALUES (32, 56, 72, '2026-12-16 01:10:45.330034+01', '2026-12-17 01:10:45.330034+01', NULL);
INSERT INTO public.rentals VALUES (33, 56, 59, '2026-12-16 01:29:54.860652+01', '2026-12-17 01:29:54.860652+01', NULL);
INSERT INTO public.rentals VALUES (34, 57, 19, '2026-12-16 10:49:56.186709+01', '2026-12-17 10:49:56.186709+01', NULL);
INSERT INTO public.rentals VALUES (35, 57, 3, '2026-12-16 10:50:18.288855+01', '2026-12-17 10:50:18.288855+01', NULL);
INSERT INTO public.rentals VALUES (36, 57, 41, '2026-12-16 10:50:42.518505+01', '2026-12-17 10:50:42.518505+01', NULL);
INSERT INTO public.rentals VALUES (37, 57, 29, '2026-12-16 10:51:27.333486+01', '2026-12-17 10:51:27.333486+01', NULL);
INSERT INTO public.rentals VALUES (38, 57, 72, '2026-12-16 10:51:30.516992+01', '2026-12-17 10:51:30.516992+01', NULL);


--
-- TOC entry 3931 (class 0 OID 0)
-- Dependencies: 223
-- Name: actors_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.actors_id_seq', 71, true);


--
-- TOC entry 3932 (class 0 OID 0)
-- Dependencies: 221
-- Name: age_ratings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.age_ratings_id_seq', 6, true);


--
-- TOC entry 3933 (class 0 OID 0)
-- Dependencies: 225
-- Name: customers_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.customers_id_seq', 57, true);


--
-- TOC entry 3934 (class 0 OID 0)
-- Dependencies: 219
-- Name: films_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.films_id_seq', 72, true);


--
-- TOC entry 3935 (class 0 OID 0)
-- Dependencies: 229
-- Name: genres_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.genres_id_seq', 90, true);


--
-- TOC entry 3936 (class 0 OID 0)
-- Dependencies: 227
-- Name: rentals_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.rentals_id_seq', 38, true);


--
-- TOC entry 3753 (class 2606 OID 16792)
-- Name: films_actors actors_films_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.films_actors
    ADD CONSTRAINT actors_films_pkey PRIMARY KEY (film_id, actor_id);


--
-- TOC entry 3741 (class 2606 OID 16696)
-- Name: actors actors_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.actors
    ADD CONSTRAINT actors_pkey PRIMARY KEY (id);


--
-- TOC entry 3739 (class 2606 OID 16674)
-- Name: age_ratings age_ratings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.age_ratings
    ADD CONSTRAINT age_ratings_pkey PRIMARY KEY (id);


--
-- TOC entry 3743 (class 2606 OID 16808)
-- Name: customers customers_email_username_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.customers
    ADD CONSTRAINT customers_email_username_key UNIQUE (email, username);


--
-- TOC entry 3745 (class 2606 OID 16710)
-- Name: customers customers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.customers
    ADD CONSTRAINT customers_pkey PRIMARY KEY (id);


--
-- TOC entry 3751 (class 2606 OID 16774)
-- Name: films_genres films_genres_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.films_genres
    ADD CONSTRAINT films_genres_pkey PRIMARY KEY (film_id, genre_id);


--
-- TOC entry 3737 (class 2606 OID 16661)
-- Name: films films_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.films
    ADD CONSTRAINT films_pkey PRIMARY KEY (id);


--
-- TOC entry 3749 (class 2606 OID 16767)
-- Name: genres genres_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.genres
    ADD CONSTRAINT genres_pkey PRIMARY KEY (id);


--
-- TOC entry 3747 (class 2606 OID 16748)
-- Name: rentals rentals_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rentals
    ADD CONSTRAINT rentals_pkey PRIMARY KEY (id);


--
-- TOC entry 3759 (class 2606 OID 16798)
-- Name: films_actors actors_films_actor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.films_actors
    ADD CONSTRAINT actors_films_actor_id_fkey FOREIGN KEY (actor_id) REFERENCES public.actors(id) ON DELETE RESTRICT;


--
-- TOC entry 3760 (class 2606 OID 16793)
-- Name: films_actors actors_films_film_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.films_actors
    ADD CONSTRAINT actors_films_film_id_fkey FOREIGN KEY (film_id) REFERENCES public.films(id) ON DELETE CASCADE;


--
-- TOC entry 3754 (class 2606 OID 16682)
-- Name: films age_ratings_films; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.films
    ADD CONSTRAINT age_ratings_films FOREIGN KEY (age_rating_id) REFERENCES public.age_ratings(id) ON DELETE RESTRICT NOT VALID;


--
-- TOC entry 3757 (class 2606 OID 16775)
-- Name: films_genres films_genres_film_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.films_genres
    ADD CONSTRAINT films_genres_film_id_fkey FOREIGN KEY (film_id) REFERENCES public.films(id) ON DELETE CASCADE;


--
-- TOC entry 3758 (class 2606 OID 16780)
-- Name: films_genres films_genres_genre_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.films_genres
    ADD CONSTRAINT films_genres_genre_id_fkey FOREIGN KEY (genre_id) REFERENCES public.genres(id) ON DELETE RESTRICT;


--
-- TOC entry 3755 (class 2606 OID 16749)
-- Name: rentals rentals_customer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rentals
    ADD CONSTRAINT rentals_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE RESTRICT;


--
-- TOC entry 3756 (class 2606 OID 16754)
-- Name: rentals rentals_film_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rentals
    ADD CONSTRAINT rentals_film_id_fkey FOREIGN KEY (film_id) REFERENCES public.films(id) ON DELETE RESTRICT;


-- Completed on 2026-12-16 12:11:56 CET

--
-- PostgreSQL database dump complete
--

\unrestrict BD8NEz3wFVvMZIjoWQF9BFGd5vUJzsWgZgbHmPq5x61bc4TeusXQtqNxmTt3flG

