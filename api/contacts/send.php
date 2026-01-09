<?php
require_once '../cors.php';
require_once '../db.php';

$name = $_POST['name'];
$phone = $_POST['phone'];
$email = $_POST['email'];
$message = $_POST['message'];

$stmt = $pdo->prepare("
  INSERT INTO contacts (name, phone, email, message)
  VALUES (?, ?, ?, ?)
");

$stmt->execute([$name, $phone, $email, $message]);

echo json_encode(['success' => true]);
