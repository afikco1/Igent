-- MySQL dump 10.13  Distrib 8.4.13, for Linux (x86_64)
--
-- Host: localhost    Database: igent_db
-- ------------------------------------------------------
-- Server version	8.4.13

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
-- Current Database: `igent_db`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `igent_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `igent_db`;

--
-- Table structure for table `conversations`
--

DROP TABLE IF EXISTS `conversations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `conversations` (
  `conversation_id` char(36) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`conversation_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `conversations`
--

LOCK TABLES `conversations` WRITE;
/*!40000 ALTER TABLE `conversations` DISABLE KEYS */;
INSERT INTO `conversations` VALUES ('d72e9a1a-ba2b-47ba-b902-4582f2287e10','2026-12-22 15:13:54'),('d832fc62-e526-4580-ba99-d603be45a224','2026-12-22 16:25:15');
/*!40000 ALTER TABLE `conversations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `messages`
--

DROP TABLE IF EXISTS `messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `messages` (
  `message_id` int NOT NULL AUTO_INCREMENT,
  `conversation_id` char(36) NOT NULL,
  `role` enum('user','assistant') NOT NULL,
  `content` mediumtext NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`message_id`),
  KEY `fk_message_conversation` (`conversation_id`),
  CONSTRAINT `fk_message_conversation` FOREIGN KEY (`conversation_id`) REFERENCES `conversations` (`conversation_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `messages`
--

LOCK TABLES `messages` WRITE;
/*!40000 ALTER TABLE `messages` DISABLE KEYS */;
INSERT INTO `messages` VALUES (5,'d72e9a1a-ba2b-47ba-b902-4582f2287e10','user','am i the best or what???','2026-12-22 15:13:54'),(6,'d72e9a1a-ba2b-47ba-b902-4582f2287e10','assistant','Of course you are! 🌟 \n\nWhat can I help you conquer today?','2026-12-22 15:13:54'),(7,'d72e9a1a-ba2b-47ba-b902-4582f2287e10','user','myself maybe?','2026-12-22 15:14:27'),(8,'d72e9a1a-ba2b-47ba-b902-4582f2287e10','assistant','Working on yourself is a big project, but definitely worth it! \n\nTo get started, where do you think you want to focus? Here are a few common areas we could work on together:\n\n* **Productivity & Habits:** Building better routines or stopping procrastination.\n* **Learning & Skills:** Picking up a new language, coding, or studying a topic.\n* **Mindset & Goals:** Setting clear objectives and staying motivated.\n* **Well-being:** Organizing your schedule to reduce stress.\n\nWhat\'s on your mind? Tell me what you\'d like to improve, and we can make a game plan.','2026-12-22 15:14:27'),(9,'d72e9a1a-ba2b-47ba-b902-4582f2287e10','user','lets work on productivity and habits','2026-12-22 15:15:17'),(10,'d72e9a1a-ba2b-47ba-b902-4582f2287e10','assistant','Awesome! Let\'s build some momentum. Improving productivity and habits is all about starting small and staying consistent. \n\nTo help us create a realistic game plan, tell me a little bit about your current situation:\n\n1. **What is your biggest struggle right now?** (e.g., procrastination, getting distracted easily, feeling overwhelmed, or lacking a morning routine?)\n2. **What is one habit you really want to build or break?** \n3. **How do you usually try to stay organized?** (e.g., apps, pen and paper, memory—or not at all?)\n\nOnce you share that, we\'ll design a simple strategy just for you!','2026-12-22 15:15:17'),(11,'d72e9a1a-ba2b-47ba-b902-4582f2287e10','user','kjnbjkhbjkh','2026-12-22 15:15:36'),(12,'d72e9a1a-ba2b-47ba-b902-4582f2287e10','assistant','Haha, looks like you hit the keyboard by accident! \n\nNo worries at all. Whenever you\'re ready to tackle that productivity game plan, just let me know your thoughts on those questions. I\'m right here!','2026-12-22 15:15:36'),(21,'d832fc62-e526-4580-ba99-d603be45a224','user','ספר לי על עצמך בקצרה','2026-12-22 16:25:15'),(22,'d832fc62-e526-4580-ba99-d603be45a224','assistant','שלום! אני Igent, עוזר חכם מבוסס בינה מלאכותית שרץ על גבי Google Gemini. \n\nאני כאן כדי לעזור לך במגוון משימות, כגון:\n* מענה על שאלות ומתן הסברים.\n* כתיבה, עריכה ותרגום של טקסטים.\n* פתרון בעיות ותכנות.\n* ארגון רעיונות ועוד.\n\nאיך תוכל להיעזר בי היום?','2026-12-22 16:25:15'),(23,'d832fc62-e526-4580-ba99-d603be45a224','user','במה אתה הכי טוב?','2026-12-22 16:25:39'),(24,'d832fc62-e526-4580-ba99-d603be45a224','assistant','אני הכי טוב במשימות שדורשות עיבוד שפה, ניתוח מידע ויצירתיות. הנה כמה תחומים מרכזיים שבהם אני יכול לעזור לך במיוחד:\n\n* **כתיבה ויצירת תוכן:** כתיבת מאמרים, אימיילים מקצועיים, פוסטים לרשתות חברתיות, סיפורים ואפילו שירים.\n* **תרגום ושפות:** תרגום טקסטים בין עשרות שפות ברמה גבוהה, כולל עברית ואנגלית.\n* **סיכום וניתוח:** לקיחת טקסטים ארוכים, מאמרים או מסמכים וזיקוק נקודות המפתח שלהם בצורה ברורה.\n* **תכנות ופתרון בעיות טכניות:** כתיבת קוד בשפות שונות (כמו Python, JavaScript ועוד), מציאת באגים והסבר על מושגים מורכבים במדעי המחשב.\n* **סיעור מוחות (Brainstorming):** הצעת רעיונות לפרויקטים, מתנות, שמות לעסקים או פתרונות לבעיות יום-יומיות.\n\nבאיזה תחום תרצה שאעזור לך היום?','2026-12-22 16:25:39'),(25,'d72e9a1a-ba2b-47ba-b902-4582f2287e10','user','my mistake','2026-12-22 16:26:59'),(26,'d72e9a1a-ba2b-47ba-b902-4582f2287e10','assistant','No problem at all! It happens. \n\nWhenever you\'re ready, just let me know what your biggest productivity struggle is, and we can dive right back in.','2026-12-22 16:26:59');
/*!40000 ALTER TABLE `messages` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-22 16:29:44
