-- MySQL dump 10.13  Distrib 8.0.46, for Linux (x86_64)
--
-- Host: localhost    Database: shri_manas_peeth
-- ------------------------------------------------------
-- Server version	8.0.46-0ubuntu0.24.04.4

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admin_activity_logs`
--

DROP TABLE IF EXISTS `admin_activity_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin_activity_logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `admin_id` int DEFAULT NULL,
  `admin_username` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `action` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `entity_type` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `entity_id` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `details` text COLLATE utf8mb4_unicode_ci,
  `ip_address` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `admin_id` (`admin_id`),
  CONSTRAINT `admin_activity_logs_ibfk_1` FOREIGN KEY (`admin_id`) REFERENCES `admins` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin_activity_logs`
--

/*!40000 ALTER TABLE `admin_activity_logs` DISABLE KEYS */;
INSERT INTO `admin_activity_logs` VALUES (1,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::ffff:127.0.0.1','2026-11-30 11:46:01'),(2,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::1','2026-11-30 12:22:24'),(3,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::ffff:127.0.0.1','2026-11-30 12:24:26'),(4,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::ffff:127.0.0.1','2026-11-30 14:08:23'),(5,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::ffff:127.0.0.1','2026-11-30 14:08:58'),(6,1,'admin','DELETE_BANNER','hero_banners','2','बैनर हटाया गया (ID: 2)','::ffff:127.0.0.1','2026-11-30 14:09:59'),(7,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::ffff:127.0.0.1','2026-11-30 14:49:18'),(8,1,'admin','CREATE_EVENT','events','4','नया कार्यक्रम जोड़ा गया: jai hind ','::ffff:127.0.0.1','2026-11-30 14:51:36'),(9,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::ffff:127.0.0.1','2026-11-30 17:06:01'),(10,1,'admin','DELETE_EVENT','events','4','कार्यक्रम हटाया गया: jai hind ','::ffff:127.0.0.1','2026-11-30 17:06:09'),(11,1,'admin','DELETE_GALLERY_IMAGE','gallery_images','5','फोटो हटाई गई (ID: 5)','::ffff:127.0.0.1','2026-11-30 17:06:31'),(12,1,'admin','DELETE_GALLERY_IMAGE','gallery_images','8','फोटो हटाई गई (ID: 8)','::ffff:127.0.0.1','2026-11-30 17:06:35'),(13,1,'admin','DELETE_GALLERY_IMAGE','gallery_images','3','फोटो हटाई गई (ID: 3)','::ffff:127.0.0.1','2026-11-30 17:06:37'),(14,1,'admin','DELETE_GALLERY_IMAGE','gallery_images','4','फोटो हटाई गई (ID: 4)','::ffff:127.0.0.1','2026-11-30 17:06:40'),(15,1,'admin','DELETE_SEVA','seva_requirements','2','सेवा आवश्यकता हटाई गई (ID: 2)','::ffff:127.0.0.1','2026-11-30 17:07:19'),(16,1,'admin','LOGOUT','admins','1','एडमिन सत्र समाप्त हुआ','::ffff:127.0.0.1','2026-11-30 17:08:03'),(17,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','152.58.31.148','2026-11-30 17:23:47'),(18,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::ffff:127.0.0.1','2026-11-30 17:25:50'),(19,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::ffff:127.0.0.1','2026-11-30 17:42:12'),(20,1,'admin','UPDATE_SEVA','seva_requirements','1','सेवा आवश्यकता अपडेट की: गौशाला में हरी घास, भूसा एवं शीतकालीन आश्रय सेवा','::ffff:127.0.0.1','2026-11-30 17:42:55'),(21,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::ffff:127.0.0.1','2026-11-30 17:49:37'),(22,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::ffff:127.0.0.1','2026-11-30 20:37:57'),(23,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::ffff:127.0.0.1','2026-11-30 21:14:31'),(24,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::1','2026-12-01 07:25:17'),(25,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','::1','2026-12-01 07:28:08'),(26,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','127.0.0.1','2026-12-01 07:29:45'),(27,1,'admin','LOGIN','admins','1','सफलतापूर्वक लॉगिन किया: admin','127.0.0.1','2026-12-01 18:42:01'),(28,1,'admin','LOGOUT','admins','1','एडमिन सत्र समाप्त हुआ','127.0.0.1','2026-12-01 18:42:41');
/*!40000 ALTER TABLE `admin_activity_logs` ENABLE KEYS */;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `full_name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('superadmin','admin','editor') COLLATE utf8mb4_unicode_ci DEFAULT 'admin',
  `is_active` tinyint(1) DEFAULT '1',
  `last_login` datetime DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'admin','admin@manaspeeth.org','$2a$10$oqnj0mGA8BHE1GUERPBrcOR6dp.CciCcDesu2Qip9T5DcxwsAgcum','मुख्य व्यवस्थापक (Admin)','superadmin',1,'2026-12-02 00:12:01','2026-11-30 11:30:55','2026-12-01 18:42:01');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;

--
-- Table structure for table `contact_messages`
--

DROP TABLE IF EXISTS `contact_messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `contact_messages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `subject` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_read` tinyint(1) DEFAULT '0',
  `reply_notes` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contact_messages`
--

/*!40000 ALTER TABLE `contact_messages` DISABLE KEYS */;
/*!40000 ALTER TABLE `contact_messages` ENABLE KEYS */;

--
-- Table structure for table `donation_settings`
--

DROP TABLE IF EXISTS `donation_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `donation_settings` (
  `id` int NOT NULL DEFAULT '1',
  `account_name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'SHRI MANAS PEETH TRUST',
  `bank_name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'State Bank of India',
  `account_number` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '394857201948',
  `ifsc_code` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'SBIN0001234',
  `branch_name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Vrindavan Dham Branch',
  `upi_id` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'shrimanaspeeth@sbi',
  `qr_code_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '/images/donation-qr.png',
  `instructions_hi` text COLLATE utf8mb4_unicode_ci,
  `instructions_en` text COLLATE utf8mb4_unicode_ci,
  `is_bank_active` tinyint(1) DEFAULT '1',
  `is_upi_active` tinyint(1) DEFAULT '1',
  `is_qr_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `donation_settings`
--

/*!40000 ALTER TABLE `donation_settings` DISABLE KEYS */;
INSERT INTO `donation_settings` VALUES (1,'SHRI MANAS PEETH TRUST','State Bank of India (SBI)','394857201948','SBIN0001234','Vrindavan Dham Branch, Mathura (U.P.)','shrimanaspeeth@sbi','/images/donation-qr.png','आप किसी भी UPI ऍप (Google Pay, PhonePe, Paytm, BHIM) के माध्यम से सीधे UPI ID पर अथवा बैंक खाते में RTGS/NEFT/IMPS द्वारा सहयोग राशि प्रेषित कर सकते हैं। दान के उपरांत रसीद हेतु 9691290133 पर व्हाट्सएप संदेश भेजें।','Contributions can be sent directly via any UPI app (Google Pay, PhonePe, Paytm, BHIM) or through direct Bank Transfer via NEFT/RTGS/IMPS. For a donation acknowledgment receipt, please share transaction details on WhatsApp (+91 98765 43210).',1,1,1,'2026-11-30 11:31:51','2026-11-30 11:31:51');
/*!40000 ALTER TABLE `donation_settings` ENABLE KEYS */;

--
-- Table structure for table `donation_settings_history`
--

DROP TABLE IF EXISTS `donation_settings_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `donation_settings_history` (
  `id` int NOT NULL AUTO_INCREMENT,
  `admin_id` int DEFAULT NULL,
  `admin_username` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `previous_details` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `new_details` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `change_summary` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ip_address` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `admin_id` (`admin_id`),
  CONSTRAINT `donation_settings_history_ibfk_1` FOREIGN KEY (`admin_id`) REFERENCES `admins` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `donation_settings_history`
--

/*!40000 ALTER TABLE `donation_settings_history` DISABLE KEYS */;
/*!40000 ALTER TABLE `donation_settings_history` ENABLE KEYS */;

--
-- Table structure for table `event_images`
--

DROP TABLE IF EXISTS `event_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `event_images` (
  `id` int NOT NULL AUTO_INCREMENT,
  `event_id` int NOT NULL,
  `image_url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `caption_hi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `caption_en` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `display_order` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `event_id` (`event_id`),
  CONSTRAINT `event_images_ibfk_1` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `event_images`
--

/*!40000 ALTER TABLE `event_images` DISABLE KEYS */;
INSERT INTO `event_images` VALUES (1,1,'/images/hero-maharaj-banner.jpg','वृन्दावन कथा का मुख्य पोस्टर','Main Poster for Vrindavan Katha',1,'2026-11-30 11:31:51'),(2,1,'/images/maharaj-vyaspeeth.png','व्यासपीठ पर विराजमान पूज्य महाराज श्री','Pujya Maharaj Shri presiding on Vyaspeeth',2,'2026-11-30 11:31:51'),(3,1,'/images/crowd-katha-1.png','कथा श्रवण करते हुए भावविभोर श्रद्धालु','Devotees absorbed in the divine discourse',3,'2026-11-30 11:31:51'),(4,3,'/images/crowd-katha-2.png','काशी कथा में उपस्थित विशाल जनसमूह','Large assembly of devotees at Kashi Katha',1,'2026-11-30 11:31:51');
/*!40000 ALTER TABLE `event_images` ENABLE KEYS */;

--
-- Table structure for table `events`
--

DROP TABLE IF EXISTS `events`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `events` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title_hi` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description_hi` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `description_en` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `katha_vachak_hi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'पूज्य जगद्गुरु महाराज श्री',
  `katha_vachak_en` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'Pujya Jagadguru Maharaj Shri',
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `daily_timing_hi` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT 'दोपहर 2:00 बजे से सायं 6:00 बजे तक',
  `daily_timing_en` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT '2:00 PM to 6:00 PM Daily',
  `venue_hi` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `venue_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `city_hi` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `city_en` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `state_hi` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `state_en` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `address_hi` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `address_en` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `google_maps_url` text COLLATE utf8mb4_unicode_ci,
  `contact_person` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `contact_phone` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `poster_image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_featured` tinyint(1) DEFAULT '0',
  `is_published` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `events`
--

/*!40000 ALTER TABLE `events` DISABLE KEYS */;
INSERT INTO `events` VALUES (1,'भव्य श्रीमद्भागवत कथा ज्ञान महायज्ञ — श्री धाम वृन्दावन','Grand Shrimad Bhagwat Katha Mahayagya — Shri Dham Vrindavan','vrindavan-bhagwat-katha-2026','<p>श्री धाम वृन्दावन के पावन तीर्थ में पूज्य जगद्गुरु महाराज श्री के पावन सानिध्य में सात दिवसीय अमृतमयी श्रीमद्भागवत कथा का भव्य आयोजन किया जा रहा है। कथा के दौरान श्री कृष्ण जन्मोत्सव, गोवर्धन पूजा एवं रुक्मिणी विवाह महोत्सव अत्यंत धूमधाम से मनाए जाएंगे। प्रतिदिन विशाल भंडारे एवं संकीर्तन का आयोजन रहेगा। समस्त भक्तजन सपरिवार सादर आमंत्रित हैं।</p>','<p>A divine seven-day Shrimad Bhagwat Katha discourse is being organized in the holy pilgrimage of Shri Dham Vrindavan under the auspicious guidance of Pujya Jagadguru Maharaj Shri. Special festivities including Krishna Janmotsav, Govardhan Annakoot, and Rukmini Vivah will be celebrated with devotional fervor. Mahaprasad will be served daily to all devotees.</p>','पूज्य जगद्गुरु महाराज श्री','Pujya Jagadguru Maharaj Shri','2026-12-15','2026-12-21','दोपहर 2:30 बजे से सायं 6:30 बजे तक','2:30 PM to 6:30 PM Daily','श्री मानस पीठ कथा प्रांगण, परिक्रमा मार्ग','Shri Manas Peeth Katha Ground, Parikrama Marg','वृन्दावन','Vrindavan','उत्तर प्रदेश','Uttar Pradesh','श्री मानस पीठ आश्रम, रमनरेती परिक्रमा मार्ग, श्री धाम वृन्दावन, जिला मथुरा (उ.प्र.)','Shri Manas Peeth Ashram, Raman Reti Parikrama Marg, Shri Dham Vrindavan, Mathura (U.P.)','https://maps.google.com/?q=Vrindavan+Mathura','श्री राघवेंद्र दास जी','+91 98765 43210','/images/hero-maharaj-banner.jpg',1,1,'2026-11-30 11:31:51','2026-11-30 11:31:51'),(2,'अलौकिक श्रीमद्भागवत कथा — माँ गंगा तट, हरिद्वार','Spiritual Shrimad Bhagwat Katha — Holy Banks of Ganga, Haridwar','haridwar-ganga-katha-2027','<p>देवभूमि हरिद्वार में माँ गंगा के पवित्र तट पर नववर्ष के पावन अवसर पर पूज्य महाराज श्री के श्रीमुख से सात दिवसीय श्रीमद्भागवत कथा अमृत वर्षा होगी। समस्त श्रद्धालु गंगा स्नान, कथा श्रवण एवं गंगा आरती का दिव्य लाभ प्राप्त करें।</p>','<p>Under the benign presence of Pujya Maharaj Shri, a 7-day divine Shrimad Bhagwat Katha is scheduled at the holy banks of sacred river Ganga in Haridwar. Devotees are invited to experience spiritual purification, katha discourse, and holy Ganga Aarti.</p>','पूज्य जगद्गुरु महाराज श्री','Pujya Jagadguru Maharaj Shri','2027-01-10','2027-01-16','दोपहर 3:00 बजे से सायं 7:00 बजे तक','3:00 PM to 7:00 PM Daily','गंगा प्रेक्षागृह, ऋषिकुल मैदान','Ganga Auditorium, Rishikul Ground','हरिद्वार','Haridwar','उत्तराखंड','Uttarakhand','ऋषिकुल विद्यापीठ मैदान के समीप, हरिद्वार, उत्तराखंड','Near Rishikul Vidyapeeth Ground, Haridwar, Uttarakhand','https://maps.google.com/?q=Haridwar+Uttarakhand','श्री विवेक शर्मा जी','+91 98765 11223','/images/maharaj-vyaspeeth.png',1,1,'2026-11-30 11:31:51','2026-11-30 11:31:51'),(3,'श्रीमद्भागवत सप्ताह ज्ञान यज्ञ — काशी विश्वनाथ धाम','Shrimad Bhagwat Saptah Gyan Yagya — Kashi Vishwanath Dham','kashi-bhagwat-katha-past','<p>मोक्षदायिनी काशी में संपन्न हुई इस ऐतिहासिक श्रीमद्भागवत कथा में हजारों श्रद्धालुओं ने भाग लिया और पूज्य महाराज श्री की अमृतवाणी का रसपान किया। कथा के समापन पर विशाल संत सम्मेलन एवं भंडारे का आयोजन हुआ।</p>','<p>Organized in the spiritual heart of Kashi, this historic Bhagwat Katha witnessed thousands of devotees drinking the nectar of devotional wisdom. The event culminated in grand saint congregation and extensive community feeding.</p>','पूज्य जगद्गुरु महाराज श्री','Pujya Jagadguru Maharaj Shri','2026-10-01','2026-10-07','दोपहर 2:00 बजे से सायं 6:00 बजे तक','2:00 PM to 6:00 PM Daily','दशाश्वमेध घाट प्रेक्षागृह','Dashashwamedh Ghat Auditorium','वाराणसी (काशी)','Varanasi (Kashi)','उत्तर प्रदेश','Uttar Pradesh','दशाश्वमेध घाट मार्ग, काशी, वाराणसी','Dashashwamedh Ghat Road, Kashi, Varanasi','https://maps.google.com/?q=Varanasi','श्री राजेश शास्त्री जी','+91 98765 99887','/images/crowd-katha-1.png',0,1,'2026-11-30 11:31:51','2026-11-30 11:31:51');
/*!40000 ALTER TABLE `events` ENABLE KEYS */;

--
-- Table structure for table `gallery_categories`
--

DROP TABLE IF EXISTS `gallery_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `gallery_categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name_hi` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name_en` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description_hi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description_en` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `display_order` int DEFAULT '0',
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `gallery_categories`
--

/*!40000 ALTER TABLE `gallery_categories` DISABLE KEYS */;
INSERT INTO `gallery_categories` VALUES (1,'श्रीमद्भागवत कथा','Shrimad Bhagwat Katha','bhagwat-katha','कथा महोत्सव एवं धार्मिक आयोजनों की पावन झलकियां','Glimpses from grand Katha discourses',1,1,'2026-11-30 11:31:51'),(2,'पूज्य महाराज श्री दर्शन','Pujya Maharaj Shri Darshan','maharaj-darshan','पूज्य महाराज श्री के दर्शन, प्रवचन एवं व्यासपीठ','Darshan of Pujya Maharaj Shri on Vyaspeeth',2,1,'2026-11-30 11:31:51'),(3,'भगवान श्री कृष्ण दर्शन','Lord Krishna Devotional','krishna-devotional','भगवान श्री कृष्ण, गीता उपदेश एवं दिव्य विग्रह','Divine Lord Krishna and Gitopadesh art',3,1,'2026-11-30 11:31:51'),(4,'गौ सेवा एवं गुरुकुल','Gau Seva & Gurukul','seva-gurukul','आश्रम के सेवा प्रकल्प, गुरुकुल एवं अन्नदान','Ashram social activities and Gurukul education',4,1,'2026-11-30 11:31:51');
/*!40000 ALTER TABLE `gallery_categories` ENABLE KEYS */;

--
-- Table structure for table `gallery_images`
--

DROP TABLE IF EXISTS `gallery_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `gallery_images` (
  `id` int NOT NULL AUTO_INCREMENT,
  `category_id` int DEFAULT NULL,
  `title_hi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `title_en` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `caption_hi` text COLLATE utf8mb4_unicode_ci,
  `caption_en` text COLLATE utf8mb4_unicode_ci,
  `image_url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_featured` tinyint(1) DEFAULT '0',
  `display_order` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `gallery_images_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `gallery_categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `gallery_images`
--

/*!40000 ALTER TABLE `gallery_images` DISABLE KEYS */;
INSERT INTO `gallery_images` VALUES (1,2,'व्यासपीठ पर विराजमान पूज्य महाराज श्री','Pujya Maharaj Shri on Vyaspeeth','श्रीमद्भागवत कथा के दौरान अमृतवाणी वर्षा करते हुए','Delivering the sacred nectar of Shrimad Bhagwat Mahapuran','/images/maharaj-vyaspeeth.png',1,1,'2026-11-30 11:31:51','2026-11-30 11:31:51'),(2,1,'श्रीमद्भागवत कथा का दिव्य पोस्टर','Shrimad Bhagwat Katha Poster','वृन्दावन कथा का औपचारिक निमंत्रण पोस्टर','Official invitation banner for Shrimad Bhagwat Katha','/images/hero-maharaj-banner.jpg',1,2,'2026-11-30 11:31:51','2026-11-30 11:31:51'),(6,1,'कथा श्रवण करते हुए श्रद्धालु भक्तगण','Devotees absorbed in Katha','हजारों की संख्या में उपस्थित श्रद्धालु एवं श्रोता','Devout gathering listening with deep spiritual attention','/images/crowd-katha-1.png',1,6,'2026-11-30 11:31:51','2026-11-30 11:31:51'),(7,4,'गुरुकुल में वेद अध्ययन करते हुए छात्र','Young Students at Vedic Gurukul','संस्कार एवं वेदों का पावन ज्ञान ग्रहण करते हुए बालक','Vedic students learning ancient sacred scriptures and values','/images/gurukul-students.jpg',1,7,'2026-11-30 11:31:51','2026-11-30 11:31:51');
/*!40000 ALTER TABLE `gallery_images` ENABLE KEYS */;

--
-- Table structure for table `hero_banners`
--

DROP TABLE IF EXISTS `hero_banners`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hero_banners` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title_hi` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subtitle_hi` text COLLATE utf8mb4_unicode_ci,
  `subtitle_en` text COLLATE utf8mb4_unicode_ci,
  `button_text_hi` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT 'विस्तार से जानें',
  `button_text_en` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT 'Learn More',
  `button_link` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '/bhagwat-katha',
  `image_url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `display_order` int DEFAULT '0',
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hero_banners`
--

/*!40000 ALTER TABLE `hero_banners` DISABLE KEYS */;
INSERT INTO `hero_banners` VALUES (1,'श्रीमद्भागवत कथा ज्ञान महायज्ञ','Shrimad Bhagwat Katha Mahayagya','पूज्य जगद्गुरु महाराज श्री के पावन श्रीमुख से अमृतमयी कथा श्रवण कर जीवन को धन्य बनाएं','Attain peace, devotion, and divine grace through the divine words of Pujya Maharaj Shri','आगामी कथा विवरण','View Upcoming Katha','/events','/images/hero-maharaj-banner.jpg',1,1,'2026-11-30 11:31:51','2026-11-30 11:31:51');
/*!40000 ALTER TABLE `hero_banners` ENABLE KEYS */;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title_hi` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description_hi` text COLLATE utf8mb4_unicode_ci,
  `description_en` text COLLATE utf8mb4_unicode_ci,
  `external_link` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `attachment_pdf` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_important` tinyint(1) DEFAULT '0',
  `priority` int DEFAULT '1',
  `expiry_date` date DEFAULT NULL,
  `is_published` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
INSERT INTO `notifications` VALUES (1,'आगामी 15 दिसम्बर से वृन्दावन धाम में भव्य श्रीमद्भागवत कथा का शुभारंभ','Grand Shrimad Bhagwat Katha begins from 15th December in Vrindavan Dham','पूज्य जगद्गुरु महाराज श्री के सानिध्य में 15 से 21 दिसम्बर तक परिक्रमा मार्ग वृन्दावन में सात दिवसीय कथा ज्ञान यज्ञ आयोजित होगा। सभी भक्त सादर आमंत्रित हैं।','A 7-day divine Shrimad Bhagwat Katha will take place in Vrindavan from 15th to 21st December. All devotees are cordially invited.','/events/vrindavan-bhagwat-katha-2026',NULL,1,1,'2026-12-22',1,'2026-11-30 11:31:51','2026-11-30 11:31:51'),(2,'शीतकालीन गौ सेवा एवं कंबल वितरण अभियान प्रारंभ','Winter Gau Seva & Blanket Distribution Drive Commenced','शीत ऋतु के दृष्टिगत आश्रम गौशाला में गौमाताओं के लिए विशेष तिरपाल, सूखा चारा एवं निर्धन संतों हेतु कंबल वितरण सेवा आरंभ की गई है।','Special winter arrangements including warm sheds, nutrition for holy cows, and warm blankets for saints have commenced.','/seva',NULL,1,2,'2027-01-31',1,'2026-11-30 11:31:51','2026-11-30 11:31:51'),(3,'गुरुकुल में नए वेदपाठी छात्रों के प्रवेश हेतु आवेदन आमंत्रित','Admissions Open for Young Vedic Students at Ashram Gurukul','श्री मानस पीठ गुरुकुल में 8 से 14 वर्ष के बालकों के लिए निःशुल्क वेद, उपनिषद एवं संस्कृत शिक्षण हेतु पंजीकरण प्रारंभ।','Free Vedic learning and holistic boarding education registration now open for boys aged 8 to 14 years.','/seva',NULL,0,3,'2027-03-31',1,'2026-11-30 11:31:51','2026-11-30 11:31:51');
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;

--
-- Table structure for table `pages`
--

DROP TABLE IF EXISTS `pages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `slug` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_hi` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subtitle_hi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `subtitle_en` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `content_hi` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `content_en` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `featured_image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `meta_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `meta_description` text COLLATE utf8mb4_unicode_ci,
  `is_published` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pages`
--

/*!40000 ALTER TABLE `pages` DISABLE KEYS */;
INSERT INTO `pages` VALUES (1,'about','हमारे बारे में','About Shri Manas Peeth','सनातन धर्म, वैदिक संस्कृति और लोक-कल्याण को समर्पित','Dedicated to Sanatan Dharma, Vedic Culture and Spiritual Upliftment','<h2>श्री मानस पीठ का परिचय एवं दिव्य संकल्प</h2><p>श्री मानस पीठ सनातन धर्म, वैदिक संस्कृति और श्रीमद्भागवत महापुराण के पावन संदेश को जन-जन तक पहुँचाने हेतु समर्पित एक प्रतिष्ठित आध्यात्मिक संस्थान है। इस पीठ का मूल उद्देश्य समाज में भक्ति, ज्ञान, वैराग्य, संस्कार और नैतिक मूल्यों की प्रतिष्ठा करना है।</p><h3>हमारे मुख्य उद्देश्य</h3><ul><li><b>श्रीमद्भागवत कथा एवं सत्संग:</b> देश-विदेश के विभिन्न नगरों एवं तीर्थों में दिव्य कथाओं का आयोजन कर मानव हृदय में भगवद्-भक्ति का संचार करना।</li><li><b>गौ सेवा एवं संवर्धन:</b> बेसहारा, वृद्ध एवं रुग्ण गौमाताओं की निःस्वार्थ सेवा, आश्रय एवं पोषण हेतु गौशाला का संचालन।</li><li><b>अन्नदान सेवा:</b> तीर्थ यात्रियों, निर्धन बंधुओं और संतों के लिए नित्य अन्नक्षेत्र एवं भंडारे का आयोजन।</li><li><b>वैदिक गुरुकुल:</b> युवा बालकों को वेद, उपनिषद, संस्कृत भाषा और सनातन संस्कारों की पारंपरिक शिक्षा प्रदान करना।</li><li><b>संत एवं तीर्थ सेवा:</b> तीर्थस्थलों में साधनारत संतों की सेवा एवं दर्शनार्थियों हेतु आध्यात्मिक वातावरण का निर्माण।</li></ul>','<h2>Introduction to Shri Manas Peeth</h2><p>Shri Manas Peeth is a premier spiritual and charitable organization devoted to propagating the timeless teachings of Sanatan Dharma, Vedic wisdom, and the holy Shrimad Bhagwat Mahapuran. Our divine mission is to instill devotion, spiritual knowledge, righteousness, and moral values across humanity.</p><h3>Our Core Objectives</h3><ul><li><b>Shrimad Bhagwat Katha:</b> Organizing sacred spiritual discourses across holy pilgrimages and cities to illuminate souls with divine love.</li><li><b>Gau Seva (Cow Care):</b> Serving abandoned, elderly, and ailing cows with protective shelter, medical treatment, and nutritious green fodder.</li><li><b>Annadan Seva:</b> Serving free, wholesome prasad and food daily to pilgrims, sadhus, and needy people.</li><li><b>Vedic Gurukul:</b> Educating young students in traditional Vedic scriptures, Sanskrit chanting, and timeless ethical values.</li><li><b>Saint Welfare:</b> Supporting elderly ascetics and spiritual practitioners in sacred pilgrimage centers.</li></ul>','/images/krishna-conch.png','About Us | Shri Manas Peeth','Learn about Shri Manas Peeth, our vision, mission, spiritual heritage, and humanitarian services.',1,'2026-11-30 11:31:51','2026-11-30 11:31:51'),(2,'maharaj','पूज्य जगद्गुरु महाराज श्री','Pujya Jagadguru Maharaj Shri','श्रीमद्भागवत के प्रकाण्ड विद्वान एवं करुणामयी संत','Eminent Vedic Scholar, Renowned Katha Vachak & Compassionate Spiritual Guide','<h2>पूज्य जगद्गुरु महाराज श्री का जीवन एवं साधना</h2><p>पूज्य जगद्गुरु महाराज श्री सनातन धर्म के परम आदरणीय संत, श्रीमद्भागवत कथा के अद्वितीय प्रवक्ता एवं अध्यात्म के आलोक-पुंज हैं। बाल्यकाल से ही प्रभु श्री कृष्ण के अनन्य उपासक महाराज श्री ने अपना सम्पूर्ण जीवन शास्त्रों के अध्ययन, हरि-नाम संकीर्तन और मानव मात्र के कल्याण में समर्पित कर दिया है।</p><p>महाराज श्री की अमृतमयी वाणी में श्रीमद्भागवत कथा का श्रवण करने से लाखों भक्तों के जीवन में सकारात्मक परिवर्तन आया है। उनकी कथा केवल एक धार्मिक आयोजन नहीं, अपितु जीवन जीने की कला, मानसिक शांति और प्रभु के प्रति अनन्य समर्पण का पावन संगम है।</p><h3>उनकी प्रमुख शिक्षाएं</h3><ul><li><b>निष्काम कर्म एवं भक्ति:</b> कर्म करते हुए प्रभु के चरणों में चित्त लगाना ही सच्ची पूजा है।</li><li><b>गौ और संत सेवा:</b> गौमाता की सेवा से समस्त देवों की कृपा सहज ही प्राप्त होती है।</li><li><b>पारिवारिक संस्कार:</b> बच्चों में सनातन संस्कृति और माता-पिता के प्रति आदर के संस्कार डालना अनिवार्य है।</li></ul>','<h2>Life and Teachings of Pujya Jagadguru Maharaj Shri</h2><p>Pujya Jagadguru Maharaj Shri is a revered saint of Sanatan tradition and one of the most beloved exponents of the Shrimad Bhagwat Katha. Endowed with profound Vedic wisdom and overflowing compassion, Maharaj Shri has inspired millions of spiritual seekers worldwide.</p><p>Through his nectarine discourses, ancient spiritual truths are communicated with practical clarity and heartfelt devotion. Devotees experience profound peace, moral guidance, and unconditional love for the Supreme Lord Shri Krishna.</p><h3>Core Teachings</h3><ul><li><b>Selfless Devotion:</b> Perform duty wholeheartedly while consecrating every action unto the Divine.</li><li><b>Protection of Cows and Saints:</b> Serving mother cow and saintly souls is the direct gateway to supreme grace.</li><li><b>Cultural Values:</b> Nurturing children with ancient Vedic ethics and respect for parents creates a noble society.</li></ul>','/images/maharaj-vyaspeeth.png','Pujya Maharaj Shri | Shri Manas Peeth','Explore the life, divine teachings, and spiritual mission of Pujya Jagadguru Maharaj Shri.',1,'2026-11-30 11:31:51','2026-11-30 11:31:51'),(3,'bhagwat-katha','श्रीमद्भागवत कथा','Shrimad Bhagwat Katha','कलिकाल में भवसागर पार कराने वाली कल्पवृक्ष स्वरूपा अमृत कथा','The Divine Nectar of Devotion & Wisdom in the Age of Kali','<h2>श्रीमद्भागवत महापुराण का अलौकिक महात्म्य</h2><p><b>\'निगमकल्पतरोर्गलितं फलं शुकमुखादमृतद्रवसंयुतम्। पिबत भागवतं रसमालयं मुहुरहो रसिका भुवि भावुकाः॥\'</b></p><p>श्रीमद्भागवत महापुराण समस्त वेदों और उपनिषदों का सार रूप परिपक्व अमृत फल है। इसमें भगवान श्री कृष्ण के दिव्य अवतारों, लीलाओं और भक्त-भगवान के अगाध प्रेम का वर्णन है। यह कथा मनुष्य को जन्म-मृत्यु के चक्र से मुक्त कर परम पद प्रदान करती है।</p><h3>कथा श्रवण के सात दिन एवं उनकी महिमा</h3><ol><li><b>प्रथम दिवस:</b> भागवत महात्म्य, धुंधुकारी उद्धार एवं शुकदेव जी का प्राकट्य।</li><li><b>द्वितीय दिवस:</b> सृष्टि वर्णन, वराह अवतार एवं कपिल देवहूति संवाद।</li><li><b>तृतीय दिवस:</b> सती चरित्र, ध्रुव चरित्र एवं जड़ भरत कथा।</li><li><b>चतुर्थ दिवस:</b> नृसिंह अवतार, गजेंद्र मोक्ष, वामन अवतार एवं नंदोत्सव (श्री कृष्ण जन्मोत्सव)।</li><li><b>पंचम दिवस:</b> बाल लीलाएं, माखन चोरी, गोवर्धन पूजा एवं छप्पन भोग।</li><li><b>षष्ठ दिवस:</b> महारास लीला, मथुरा गमन, कंस वध एवं रुक्मिणी विवाह महोत्सव।</li><li><b>सप्तम दिवस:</b> सुदामा चरित्र, उद्धव उपदेश, परीक्षित मोक्ष एवं व्यास पूजन।</li></ol>','<h2>The Transcendental Glory of Shrimad Bhagwat</h2><p>Shrimad Bhagwat Mahapuran is celebrated as the ripe nectarine fruit of the wish-fulfilling tree of Vedic scriptures. Delivered by Sage Shukadeva to King Parikshit, this sacred scripture illuminates the supreme path of Prema Bhakti (divine love) and ultimate liberation.</p><h3>The Seven Sacred Days of Katha</h3><ol><li><b>Day 1:</b> Bhagwat Mahatmya, Liberation of Dhundhukari, and Advent of Sage Shukadeva.</li><li><b>Day 2:</b> Creation of the Universe, Varaha Avatar, and Kapila-Devahuti dialogue.</li><li><b>Day 3:</b> Sati Charitra, Dhruva Charitra, and Story of Jada Bharata.</li><li><b>Day 4:</b> Narasimha Avatar, Gajendra Moksha, Vamana Avatar, and Grand Krishna Janmotsav.</li><li><b>Day 5:</b> Childhood Pastimes, Govardhan Leela, and Annakoot Chhappan Bhog.</li><li><b>Day 6:</b> Maharaas, Kamsa Vadha, and Divine Rukmini Vivah Mahotsav.</li><li><b>Day 7:</b> Sudama Charitra, Uddhava Gita, King Parikshit Liberation, and Purnahuti.</li></ol>','/images/hero-maharaj-banner.jpg','Shrimad Bhagwat Katha | Shri Manas Peeth','Discover the deep spiritual significance and 7-day schedule of Shrimad Bhagwat Katha.',1,'2026-11-30 11:31:51','2026-11-30 11:31:51'),(4,'seva','सेवा एवं सहयोग','Seva & Social Initiatives','नर सेवा ही नारायण सेवा है — पुण्य कार्यों में अपनी आहुति दें','Service to Living Beings is Worship of the Divine — Join our Noble Causes','<h2>श्री मानस पीठ के विविध सेवा प्रकल्प</h2><p>धर्म केवल पूजा-पाठ तक सीमित नहीं, अपितु संकटग्रस्त जीवों और समाज की सेवा करना ही धर्म का वास्तविक स्वरूप है। श्री मानस पीठ निरंतर अनेक लोक-कल्याणकारी प्रकल्पों का संचालन करता आ रहा है:</p><ul><li><b>गौशाला सेवा:</b> सैकड़ों निराश्रित गौमाताओं को स्वच्छ जल, हरा चारा, औषधियां एवं वात्सल्यपूर्ण देखभाल।</li><li><b>नित्य अन्नक्षेत्र:</b> प्रतिदिन सैकड़ों संतों, तीर्थयात्रियों और जरूरतमंदों को सात्विक प्रसाद वितरण।</li><li><b>गुरुकुल संचालन:</b> आर्थिक रूप से निर्बल बालकों को निःशुल्क आवास, भोजन, वस्त्र एवं वैदिक शिक्षा।</li><li><b>चिकित्सा सहायता:</b> असहाय वृद्धों एवं संतों को आवश्यक स्वास्थ्य सेवा एवं दवाइयां उपलब्ध कराना।</li></ul>','<h2>Noble Seva Initiatives by Shri Manas Peeth</h2><p>True spirituality blossoms in compassionate action. Shri Manas Peeth actively carries out several humanitarian and spiritual services for community welfare:</p><ul><li><b>Gaushala Seva:</b> Nutritious fodder, clean shelter, medical treatment, and loving care for rescued cows.</li><li><b>Daily Annakshetra (Food Relief):</b> Distributing sanctified meals (prasad) to pilgrims, sadhus, and families.</li><li><b>Vedic Gurukul:</b> Free boarding, lodging, clothing, and traditional education for underprivileged students.</li><li><b>Medical Assistance:</b> Healthcare and medications for aged ascetics and needy residents.</li></ul>','/images/gurukul-students.jpg','Seva & Initiatives | Shri Manas Peeth','Explore cow protection, food distribution, Gurukul education and humanitarian seva at Shri Manas Peeth.',1,'2026-11-30 11:31:51','2026-11-30 11:31:51'),(5,'contact','संपर्क करें','Contact Us','श्री मानस पीठ परिवार से जुड़े एवं किसी भी जानकारी हेतु संपर्क करें','Connect with Shri Manas Peeth family for inquiries and event invitations','<h2>हमसे संपर्क करें</h2><p>यदि आप अपने नगर में श्रीमद्भागवत कथा का आयोजन करवाना चाहते हैं, आश्रम के सेवा प्रकल्पों में सहयोग करना चाहते हैं, या पूज्य महाराज श्री के दर्शन एवं मार्गदर्शन प्राप्त करना चाहते हैं, तो कृपया नीचे दिए गए माध्यमों से संपर्क करें।</p>','<h2>Get in Touch with Us</h2><p>For hosting Shrimad Bhagwat Katha in your city, contributing to our charitable initiatives, or meeting Pujya Maharaj Shri, please reach out using the contact information below.</p>','/images/logo.png','Contact Us | Shri Manas Peeth','Contact Shri Manas Peeth for Bhagwat Katha organizing, seva contributions, and pilgrimage details.',1,'2026-11-30 11:31:51','2026-11-30 11:31:51');
/*!40000 ALTER TABLE `pages` ENABLE KEYS */;

--
-- Table structure for table `seva_requirements`
--

DROP TABLE IF EXISTS `seva_requirements`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `seva_requirements` (
  `id` int NOT NULL AUTO_INCREMENT,
  `category` enum('gauseva','annadan','santseva','dharmik_aayojan','mandir_ashram','shiksha','samajik','other') COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_hi` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description_hi` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `description_en` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `image_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `estimated_budget` decimal(12,2) DEFAULT NULL,
  `target_amount` decimal(12,2) DEFAULT NULL,
  `raised_amount` decimal(12,2) DEFAULT '0.00',
  `status` enum('active','completed','urgent') COLLATE utf8mb4_unicode_ci DEFAULT 'active',
  `is_published` tinyint(1) DEFAULT '1',
  `display_order` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `seva_requirements`
--

/*!40000 ALTER TABLE `seva_requirements` DISABLE KEYS */;
INSERT INTO `seva_requirements` VALUES (1,'gauseva','गौशाला में हरी घास, भूसा एवं शीतकालीन आश्रय सेवा','Green Fodder & Winter Shelter for Rescued Cows','आश्रम गौशाला में 250 से अधिक निराश्रित एवं वृद्ध गौमाताओं के लिए दैनिक पौष्टिक हरा चारा, चोकर, गुड़ एवं शीत से बचाव हेतु तिरपाल एवं गद्दों की व्यवस्था।','Daily nourishing green fodder, mineral supplements, and warm winter protective sheltering for over 250 rescued cows residing at the Ashram Gaushala.','/uploads/images/gauseva-1796060575307-559673.jpeg',500000.00,500000.00,285000.00,'active',1,1,'2026-11-30 11:31:51','2026-11-30 17:42:55'),(3,'shiksha','गुरुकुल में 50 विद्यार्थियों का वार्षिक वेद अध्ययन संरक्षण','Vedic Education Sponsorship for 50 Gurukul Students','आश्रम गुरुकुल में शिक्षा प्राप्त कर रहे ब्रह्मचारी छात्रों के लिए पुस्तकें, सात्विक भोजन, आवास एवं योग्य आचार्यों द्वारा वेद-वेदांग प्रशिक्षण।','Sponsoring books, uniform robes, lodging, and dedicated Vedic teachers for young brahmacharis preserving ancient scriptural traditions.','/images/gurukul-students.jpg',600000.00,600000.00,420000.00,'active',1,3,'2026-11-30 11:31:51','2026-11-30 11:31:51'),(4,'santseva','वृद्ध एवं रुग्ण संतों की नित्य औषधि एवं चिकित्सा सेवा','Medical and Healthcare Support for Elderly Ascetics','तीर्थों में भजन-साधनारत वृद्ध संतों को नियमित स्वास्थ्य जांच, आवश्यक जीवनरक्षक दवाइयां एवं अस्पताल चिकित्सा सहयोग।','Providing regular health checkups, vital medicines, and emergency hospitalization support for saintly ascetics living in sacred pilgrimages.','/images/maharaj-vyaspeeth.png',250000.00,250000.00,145000.00,'active',1,4,'2026-11-30 11:31:51','2026-11-30 11:31:51');
/*!40000 ALTER TABLE `seva_requirements` ENABLE KEYS */;

--
-- Table structure for table `site_settings`
--

DROP TABLE IF EXISTS `site_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `site_settings` (
  `id` int NOT NULL DEFAULT '1',
  `org_name_hi` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'श्री मानस पीठ',
  `org_name_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Shri Manas Peeth',
  `tagline_hi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'सनातन संस्कृति, अध्यात्म एवं श्रीमद्भागवत कथा का पावन केंद्र',
  `tagline_en` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'Sacred Center for Sanatan Culture, Spirituality & Shrimad Bhagwat Katha',
  `logo_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '/images/logo.png',
  `phone_1` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '+91 98765 43210',
  `phone_2` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '+91 91234 56789',
  `email_1` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT 'contact@shrimanaspeeth.org',
  `email_2` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT 'seva@shrimanaspeeth.org',
  `address_hi` text COLLATE utf8mb4_unicode_ci,
  `address_en` text COLLATE utf8mb4_unicode_ci,
  `header_notice_hi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '|| ॐ नमो भगवते वासुदेवाय || पूज्य जगद्गुरु महाराज श्री के सानिध्य में भव्य श्रीमद्भागवत कथा ज्ञान महायज्ञ',
  `header_notice_en` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '|| Om Namo Bhagavate Vasudevaya || Grand Shrimad Bhagwat Katha under the divine presence of Pujya Maharaj Shri',
  `facebook_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'https://facebook.com',
  `youtube_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'https://youtube.com',
  `instagram_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'https://instagram.com',
  `twitter_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'https://twitter.com',
  `whatsapp_number` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '+919691290133',
  `meta_title_hi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'श्री मानस पीठ | सनातन धर्म एवं श्रीमद्भागवत कथा',
  `meta_title_en` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'Shri Manas Peeth | Sanatan Dharma & Shrimad Bhagwat Katha',
  `meta_description_hi` text COLLATE utf8mb4_unicode_ci,
  `meta_description_en` text COLLATE utf8mb4_unicode_ci,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `site_settings`
--

/*!40000 ALTER TABLE `site_settings` DISABLE KEYS */;
INSERT INTO `site_settings` VALUES (1,'श्री मानस पीठ','Shri Manas Peeth','सनातन संस्कृति, अध्यात्म एवं श्रीमद्भागवत कथा का पावन केंद्र','Sacred Center for Sanatan Culture, Spirituality & Shrimad Bhagwat Katha','/images/logo.png','+91 96912 90133','+91 99813 96782','jagadgurushriramanandacharya@gmail.com','jagadgurushriramanandacharya@gmail.com','श्री मानस पीठ, खजुरीताल, ग्राम एवं पोस्ट: खजुरीताल, तहसील: अमरपाटन, जिला: सतना, मध्य प्रदेश – 485775, भारत','Shri Manas Peeth Khajurital, Village & Post: Khajurital, Tehsil: Amarpatan, District: Satna, Madhya Pradesh – 485775, India','|| ॐ नमो भगवते वासुदेवाय || पूज्य जगद्गुरु महाराज श्री के सानिध्य में भव्य श्रीमद्भागवत कथा ज्ञान महायज्ञ','|| Om Namo Bhagavate Vasudevaya || Divine Shrimad Bhagwat Katha Mahotsav under the auspicious guidance of Pujya Maharaj Shri','https://www.facebook.com/Khajuritaal?mibextid=ZbWKwL','https://www.youtube.com/@shrimanaspeeth','https://www.instagram.com/shri_manas_peeth','https://twitter.com','+919691290133','श्री मानस पीठ | पूज्य महाराज श्री एवं श्रीमद्भागवत कथा','Shri Manas Peeth | Pujya Maharaj Shri & Shrimad Bhagwat Katha','श्री मानस पीठ सनातन धर्म, वैदिक संस्कृति, पूज्य महाराज श्री के प्रवचन, श्रीमद्भागवत कथा एवं जन-कल्याणकारी सेवा प्रकल्पों का पावन आध्यात्मिक संस्थान है।','Shri Manas Peeth is a revered spiritual institution dedicated to Sanatan Dharma, Vedic culture, Bhagwat Katha discourses by Pujya Maharaj Shri, and philanthropic services.','2026-12-01 12:50:19');
/*!40000 ALTER TABLE `site_settings` ENABLE KEYS */;

--
-- Table structure for table `volunteer_requests`
--

DROP TABLE IF EXISTS `volunteer_requests`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `volunteer_requests` (
  `id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `city` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `state` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `seva_interest` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `message` text COLLATE utf8mb4_unicode_ci,
  `status` enum('new','contacted','approved','rejected') COLLATE utf8mb4_unicode_ci DEFAULT 'new',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `volunteer_requests`
--

/*!40000 ALTER TABLE `volunteer_requests` DISABLE KEYS */;
/*!40000 ALTER TABLE `volunteer_requests` ENABLE KEYS */;

--
-- Table structure for table `youtube_videos`
--

DROP TABLE IF EXISTS `youtube_videos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `youtube_videos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title_hi` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description_hi` text COLLATE utf8mb4_unicode_ci,
  `description_en` text COLLATE utf8mb4_unicode_ci,
  `youtube_url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `video_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `thumbnail_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_featured` tinyint(1) DEFAULT '0',
  `display_order` int DEFAULT '0',
  `is_published` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `youtube_videos`
--

/*!40000 ALTER TABLE `youtube_videos` DISABLE KEYS */;
INSERT INTO `youtube_videos` VALUES (1,'Mangal Kalash Yatra Jagadguru Ramalalacharya Ji Maharaj // कोड़र,जैसो नागौद','Mangal Kalash Yatra Jagadguru Ramalalacharya Ji Maharaj // कोड़र,जैसो नागौद','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=c-JkpXhwFXQ','c-JkpXhwFXQ','https://i.ytimg.com/vi/c-JkpXhwFXQ/hqdefault.jpg',1,1,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(2,'कोई भी कर्म करने से पहले एक बार जरूर सोचें! | कर्म और उसके परिणाम | जीवन की अनमोल सीख','कोई भी कर्म करने से पहले एक बार जरूर सोचें! | कर्म और उसके परिणाम | जीवन की अनमोल सीख','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=eIs2jfspT2s','eIs2jfspT2s','https://i.ytimg.com/vi/eIs2jfspT2s/hqdefault.jpg',1,2,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(3,'नरसिंह अवतार की अद्भुत कथा | भक्त प्रह्लाद की रक्षा के लिए प्रकट हुए भगवान विष्णु','नरसिंह अवतार की अद्भुत कथा | भक्त प्रह्लाद की रक्षा के लिए प्रकट हुए भगवान विष्णु','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=F0wRyKDLMCI','F0wRyKDLMCI','https://i.ytimg.com/vi/F0wRyKDLMCI/hqdefault.jpg',1,3,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(4,'\"सादा जीवन, उच्च विचार: जानिए पुराने समय के लोग आधुनिक युग से अधिक सुखी और संतुष्ट क्यों थे?\"','\"सादा जीवन, उच्च विचार: जानिए पुराने समय के लोग आधुनिक युग से अधिक सुखी और संतुष्ट क्यों थे?\"','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=_j-kfUIiG5w','_j-kfUIiG5w','https://i.ytimg.com/vi/_j-kfUIiG5w/hqdefault.jpg',1,4,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(5,'भव्य दीपोत्सव महोत्सव श्री मानसपीठ, खजुरीताल Jagadguru Ramalalacharya Ji Maharaj','भव्य दीपोत्सव महोत्सव श्री मानसपीठ, खजुरीताल Jagadguru Ramalalacharya Ji Maharaj','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=Xz40ZXqtnUs','Xz40ZXqtnUs','https://i.ytimg.com/vi/Xz40ZXqtnUs/hqdefault.jpg',1,5,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(6,'भव्य मंगल कलश यात्रा कोड़र,जसो नागौद // Jagadguru Ramalalacharya Ji Maharaj','भव्य मंगल कलश यात्रा कोड़र,जसो नागौद // Jagadguru Ramalalacharya Ji Maharaj','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=zXSsmVjwMkY','zXSsmVjwMkY','https://i.ytimg.com/vi/zXSsmVjwMkY/hqdefault.jpg',1,6,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(7,'हनुमान जयंती की मंगल बधाई #hanumanbhakti #hanuman','हनुमान जयंती की मंगल बधाई #hanumanbhakti #hanuman','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=1bwvX0ziipc','1bwvX0ziipc','https://i.ytimg.com/vi/1bwvX0ziipc/hqdefault.jpg',0,7,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(8,'सुखी कोन है? #jagadguru_ramlalacharyaji #sanatandharma #bhakti','सुखी कोन है? #jagadguru_ramlalacharyaji #sanatandharma #bhakti','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=4MIrimItoDU','4MIrimItoDU','https://i.ytimg.com/vi/4MIrimItoDU/hqdefault.jpg',0,8,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(9,'नाटक के पात्रों जैसा है ये जीवन सुनिए जीवन का सत्य','नाटक के पात्रों जैसा है ये जीवन सुनिए जीवन का सत्य','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=4-mXIMzKd3A','4-mXIMzKd3A','https://i.ytimg.com/vi/4-mXIMzKd3A/hqdefault.jpg',0,9,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(10,'धर्म का सही पालन करिए.... #sanatandharma','धर्म का सही पालन करिए.... #sanatandharma','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=50qJ4otdMVg','50qJ4otdMVg','https://i.ytimg.com/vi/50qJ4otdMVg/hqdefault.jpg',0,10,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(11,'पावन पर्दापण, बरा रीवा में #rewa #bhajan #sitaram','पावन पर्दापण, बरा रीवा में #rewa #bhajan #sitaram','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=5xipsTtv1rs','5xipsTtv1rs','https://i.ytimg.com/vi/5xipsTtv1rs/hqdefault.jpg',0,11,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(12,'पुत्र को कर्मयोगी होना क्यों आवश्यक है? #karma #putra #bhakti','पुत्र को कर्मयोगी होना क्यों आवश्यक है? #karma #putra #bhakti','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=6TknVsrMQhg','6TknVsrMQhg','https://i.ytimg.com/vi/6TknVsrMQhg/hqdefault.jpg',0,12,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(13,'मानस पीठ खजुरी ताल आश्रम दर्शन #jagadguru_ramlalacharyaji','मानस पीठ खजुरी ताल आश्रम दर्शन #jagadguru_ramlalacharyaji','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=79EtSapMcnE','79EtSapMcnE','https://i.ytimg.com/vi/79EtSapMcnE/hqdefault.jpg',0,13,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(14,'ईश्वर मनुष्य के हृदय की शुद्धता देखते है कैसे?','ईश्वर मनुष्य के हृदय की शुद्धता देखते है कैसे?','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=8lE2o2Rx-N8','8lE2o2Rx-N8','https://i.ytimg.com/vi/8lE2o2Rx-N8/hqdefault.jpg',0,14,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(15,'हर समय पैसे के लिए नहीं रोना चाहिए — जीवन का अनमोल सूत्र','हर समय पैसे के लिए नहीं रोना चाहिए — जीवन का अनमोल सूत्र','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=AWieGiOqcxk','AWieGiOqcxk','https://i.ytimg.com/vi/AWieGiOqcxk/hqdefault.jpg',0,15,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(16,'भव्य कलश यात्रा JASHO NAGOD #kalashyatra','भव्य कलश यात्रा JASHO NAGOD #kalashyatra','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=DdtK5YDv9RI','DdtK5YDv9RI','https://i.ytimg.com/vi/DdtK5YDv9RI/hqdefault.jpg',0,16,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(17,'नाम का प्रभाव अद्भुत है #jagadguru_ramlalacharyaji','नाम का प्रभाव अद्भुत है #jagadguru_ramlalacharyaji','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=E6gAwDg4pMQ','E6gAwDg4pMQ','https://i.ytimg.com/vi/E6gAwDg4pMQ/hqdefault.jpg',0,17,1,'2026-11-30 11:31:51','2026-12-01 12:54:53'),(18,'श्री रामचरित मानस की वर्तमान समाज में आवश्यकता','श्री रामचरित मानस की वर्तमान समाज में आवश्यकता','पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन','Discourse by Jagadguru Ramalalacharya Ji Maharaj','https://www.youtube.com/watch?v=FeG12cCuLC4','FeG12cCuLC4','https://i.ytimg.com/vi/FeG12cCuLC4/hqdefault.jpg',0,18,1,'2026-11-30 11:31:51','2026-12-01 12:54:53');
/*!40000 ALTER TABLE `youtube_videos` ENABLE KEYS */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-03 10:17:17
