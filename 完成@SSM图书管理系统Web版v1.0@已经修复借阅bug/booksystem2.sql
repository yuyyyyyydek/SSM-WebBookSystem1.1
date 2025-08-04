-- MySQL dump 10.13  Distrib 8.0.36, for Win64 (x86_64)
--
-- Host: localhost    Database: booksystem2
-- ------------------------------------------------------
-- Server version	8.0.36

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
-- Table structure for table `t_admini`
--

DROP TABLE IF EXISTS `t_admini`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `t_admini` (
  `id` int NOT NULL AUTO_INCREMENT,
  `admini` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `admpass` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `t_admini`
--

LOCK TABLES `t_admini` WRITE;
/*!40000 ALTER TABLE `t_admini` DISABLE KEYS */;
INSERT INTO `t_admini` VALUES (1,'nan','123'),(2,'lin','123'),(3,'zhang','123'),(4,'yu','123'),(5,'jun','123'),(6,'zyp','123'),(7,'qdd','123'),(8,'xzj','123456'),(9,'yql','123456'),(10,'qty','123456'),(11,'bai','123456'),(19,'NAN','123'),(21,'ABCDEFGHHHHW','123'),(22,'WWWWWWWWWWWW','123');
/*!40000 ALTER TABLE `t_admini` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `t_book`
--

DROP TABLE IF EXISTS `t_book`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `t_book` (
  `id` int NOT NULL AUTO_INCREMENT,
  `bookname` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `bookauthor` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `bookprice` decimal(10,2) NOT NULL,
  `bookamount` int NOT NULL,
  `booktype` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=111 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `t_book`
--

LOCK TABLES `t_book` WRITE;
/*!40000 ALTER TABLE `t_book` DISABLE KEYS */;
INSERT INTO `t_book` VALUES (3,'线性代数','张雪',73.00,2,'基础学科类'),(4,'大学英语一','张九',50.00,7,'基础学科'),(6,'概率论与图论','张雪12',100.00,32,'基础学科类'),(7,'新华字典','张雪泽',20.00,18,'基础学科类'),(11,'23233333333333333','张三丰',88.00,20,'基础学科类'),(24,'2443333','张三丰',88.00,20,'基础学科类'),(25,'图书14','作者11',20.00,31,'必修科目'),(26,'图书14','作者11',20.00,30,'必修科目'),(27,'图书14','作者11',20.00,30,'必修科目'),(28,'图书14','作者11',20.00,29,'必修科目'),(29,'图书14','作者11',20.00,30,'必修科目'),(32,'图书14','作者11',20.00,30,'必修科目'),(33,'图书142','作者11',20.00,1,'必修科目'),(34,'百从','如花',30.00,1,'小说'),(36,'百从','如花',30.00,1,'小说'),(45,'设计','张三',20.00,30,'必修一'),(46,'设计','张三',20.00,30,'必修一'),(47,'设计','张三',20.00,30,'必修一'),(48,'设计','张三',20.00,30,'必修一'),(49,'设计','张三',20.00,30,'必修一'),(63,'测试图书价格','测试图书价格',3.00,2,'测试图书价格'),(64,'测试二','张三',5.00,2,'测试'),(67,'狼道','匿名',30.00,20,'杂志'),(74,'鲁滨逊漂流记','张三丰',88.00,20,'基础学科类'),(75,'鲁滨逊漂流记','张三丰',88.00,1,'基础学科类'),(76,'鲁滨逊漂流记','张三丰',88.00,1,'基础学科类'),(77,'鲁滨逊漂流记','张三丰',88.00,1,'基础学科类'),(78,'新华字典','张雪泽',20.00,1,'基础学科类'),(85,'百从','如花',30.00,1,'小说'),(97,'java从入门到精通','明日科技',59.00,3,'学习类'),(99,'Java核心技术卷(一)','霍斯特曼',108.00,20,'计算机类'),(100,'鲁滨逊漂流记222','张三丰',88.00,20,'基础学科类'),(102,'测试图书111','测试作者111',58.00,35,'计算机类'),(106,'土林','图灵',100.00,3,'计算机类'),(107,'C++ Primer plus','史蒂芬·普拉达',98.00,3,'计算机类'),(108,'是否要修改为不可更改','测试作者',20.00,2,'计算机类'),(109,'张某人的自传','张霖',88.00,297,'小说'),(110,'黄百韬的自传','黄百韬',1.00,1,'小说');
/*!40000 ALTER TABLE `t_book` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `t_lender`
--

DROP TABLE IF EXISTS `t_lender`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `t_lender` (
  `id` int NOT NULL AUTO_INCREMENT,
  `bookname` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `bookauthor` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `bookprice` decimal(10,2) NOT NULL,
  `bookamount` int NOT NULL,
  `booktype` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `lender` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `mobile` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `money` decimal(10,2) NOT NULL,
  `time` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `bookid` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=172 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `t_lender`
--

LOCK TABLES `t_lender` WRITE;
/*!40000 ALTER TABLE `t_lender` DISABLE KEYS */;
INSERT INTO `t_lender` VALUES (118,'24测试修改图书','测试作者',20.00,28,'计算机类','张天宇2','18334558585',180.00,'20250730',24),(119,'24测试修改图书','测试作者',20.00,28,'计算机类','张天宇2','18334558585',180.00,'20250730',24),(120,'24测试修改图书','测试作者',20.00,28,'计算机类','张天宇2','18334558585',180.00,'20250730',24),(121,'图书14','测试作者',20.00,25,'计算机类','张宇','182',500.00,'20250730',24),(124,'图书14','测试作者',20.00,22,'计算机类','zyp','122',200.00,'2025',24),(125,'图书14','测试作者',20.00,21,'计算机类','zyp','188',200.00,'2025',24),(156,'张某人的自传','张霖',88.00,300,'小说','张霖宇','103',200.00,'20250731',109),(159,'张某人的自传','张霖',88.00,299,'小说','张霖宇','103',200.00,'20250731',109),(161,'狼道','匿名',30.00,23,'杂志','张霖宇','13994679490',31.00,'20250731',67),(162,'狼道','匿名',30.00,22,'杂志','张霖宇','13994679798',34.00,'20250731',67),(163,'狼道','匿名',30.00,21,'杂志','张霖宇','13994679890',36.00,'20250731',67),(170,'张某人的自传','张霖',88.00,298,'小说','张宇霖','13994679590',100.00,'20250801',109);
/*!40000 ALTER TABLE `t_lender` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `t_reader`
--

DROP TABLE IF EXISTS `t_reader`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `t_reader` (
  `id` int NOT NULL AUTO_INCREMENT,
  `reader` varchar(255) NOT NULL,
  `reader_password` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=154 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `t_reader`
--

LOCK TABLES `t_reader` WRITE;
/*!40000 ALTER TABLE `t_reader` DISABLE KEYS */;
INSERT INTO `t_reader` VALUES (132,'tom','456'),(133,'qian','123'),(134,'lin','123'),(135,'nan','123'),(136,'1000','1000'),(137,'chi','123'),(138,'qty','123'),(139,'zyp','123'),(140,'liz','123'),(141,'zly','123'),(142,'lbx','123'),(146,'nan2','123'),(147,'NAN','123'),(148,'Nan','123'),(150,'nan222','123'),(151,'nan22','1'),(152,'nan3','12'),(153,'nan123','123');
/*!40000 ALTER TABLE `t_reader` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `t_user`
--

DROP TABLE IF EXISTS `t_user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `t_user` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `t_user`
--

LOCK TABLES `t_user` WRITE;
/*!40000 ALTER TABLE `t_user` DISABLE KEYS */;
INSERT INTO `t_user` VALUES (25,'lin','123'),(26,'nan','123');
/*!40000 ALTER TABLE `t_user` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-04  4:11:27
