-- MySQL dump 10.13  Distrib 9.6.0, for macos14.8 (x86_64)
--
-- Host: localhost    Database: Jakes_DB
-- ------------------------------------------------------
-- Server version	8.4.8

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
-- Table structure for table `cars`
--

/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cars` (
  `listingid` int NOT NULL AUTO_INCREMENT,
  `userid` binary(16) NOT NULL,
  `type` varchar(45) DEFAULT NULL,
  `title` varchar(55) DEFAULT NULL,
  `description` varchar(405) DEFAULT NULL,
  `value` decimal(2,0) DEFAULT NULL,
  `location` varchar(40) DEFAULT NULL,
  `imgUrl` varchar(100) DEFAULT NULL,
  `ImgUrl2` varchar(100) DEFAULT NULL,
  `isactive` tinyint DEFAULT NULL,
  `soldtoid` binary(16) DEFAULT NULL,
  PRIMARY KEY (`listingid`),
  KEY `userid_idx` (`userid`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cars`
--

LOCK TABLES `cars` WRITE;
/*!40000 ALTER TABLE `cars` DISABLE KEYS */;
INSERT INTO `cars` VALUES (8,_binary '3\Ô^*\ÒäÖN9	Äi','hot wheels','A-Team Van','This is one of the original vans from the tv show  -Like brand new condition. Possibly the only one still in existence with zero bullet holes in it!',65,'Bay City, Mi','/uploads/Car_1773776882650.jpeg','/uploads/Car_1773776882664.jpeg',NULL,NULL);
INSERT INTO `cars` VALUES (9,_binary '3\Ô^*\ÒäÖN9	Äi','hot wheels','Cyber Truck','This one used to be Elon\'s daily driver, it comes loaded with special features like bullet proof glass and a trailer hitch made out of rubber!',60,'Midland, Mi','/uploads/Car_1773777157428.jpeg','/uploads/Car_1773777157440.jpeg',NULL,NULL);
INSERT INTO `cars` VALUES (10,_binary '3\Ô^*\ÒäÖN9	Äi','matchbox','Mercedes G-Class','Driver speaks with a strong French accent, says \"Wee Wee, Poo Poo\" a lot but you get used to it... 4 Wheel drive works.',5,'Flint, Mi','/uploads/Car_1773777439373.jpeg','/uploads/Car_1773777439382.jpeg',NULL,NULL);
INSERT INTO `cars` VALUES (11,_binary '3\Ô^*\ÒäÖN9	Äi','matchbox','Sherrif Rosco P Coltrane','This is the real deal, although it was only used in one episode - Dukes of Hazzard',3,'Hazzard, GA','/uploads/Car_1773777659577.jpeg','/uploads/Car_1773777659591.jpeg',NULL,NULL);
INSERT INTO `cars` VALUES (12,_binary '3\Ô^*\ÒäÖN9	Äi','jada','Sally\'s Mustang','She never did slow it down and so the paint has suffered a bit (See Pics) High mileage 351 Cleveland V8 still runs great..',3,'Orlando, FL','/uploads/Car_1773777954642.jpeg','/uploads/Car_1773777954656.jpeg',NULL,NULL);
INSERT INTO `cars` VALUES (13,_binary '3\Ô^*\ÒäÖN9	Äi','hot wheels','Porsche 911 Carrera','This thing is flawless, 0-60 in 2.3 seconds it will blow your hair back son!',8,'Toledo, OH','/uploads/Car_1773778155791.jpeg','/uploads/Car_1773778155802.jpeg',NULL,NULL);
INSERT INTO `cars` VALUES (14,_binary '3\Ô^*\ÒäÖN9	Äi','hot wheels','Supra Sleeper','This car looks like a stock Supra but it has a 3 stage NOS kit and dual superchargers. It\'s been known to frustrate local law enforcement on several occasions....',18,'Coleman, Mi','/uploads/Car_1773778380118.jpeg','/uploads/Car_1773778380126.jpeg',NULL,NULL);
INSERT INTO `cars` VALUES (15,_binary '3\Ô^*\ÒäÖN9	Äi','jada','SHARE O GINI','This is Stephen Sharer\'s actual Sharogini from the youtube videos. How did we get it? - He sold it to feed his new addiction to jellybeans! We are rooting for you Steve!',50,'Austin, TX','/uploads/Car_1773778596427.jpeg','/uploads/Car_1773778596438.jpeg',NULL,NULL);
/*!40000 ALTER TABLE `cars` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `userid` binary(16) NOT NULL,
  `username` varchar(16) NOT NULL,
  `email` varchar(55) DEFAULT NULL,
  `password` varchar(60) NOT NULL,
  `create_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`userid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (_binary '3\Ô^*\ÒäÖN9	Äi','t','t@mail.com','$2b$10$IZuhViiFc5z92fPE1.VGtezEr.cFYbxtZTa3o0lKwzhhrkL6K424m','2026-03-12 15:42:25');
INSERT INTO `users` VALUES (_binary '\Z\Ò\Ú˝\Ò≥\ıû≥®0\ı?','carlover','carlover@gmail.com','$2b$10$LZr/m0qUw5AkWYZb4NOuGepd9BZKN7JySrK3Si3JhIjwUIBF0Q3Z2','2026-02-04 19:10:01');
INSERT INTO `users` VALUES (_binary '=è†˙\Ò≥\ıû≥®0\ı?','trucklover','trucklove@hotmail.net','$2b$10$UybZIvPBR8N3S1z6t96u2eoEU14imxJsxuqHu3fobZXe2UMP1xZ4q','2026-02-04 20:22:34');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'Jakes_DB'
--
--
-- WARNING: can't read the INFORMATION_SCHEMA.libraries table. It's most probably an old server 8.4.8.
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-17 20:19:54
