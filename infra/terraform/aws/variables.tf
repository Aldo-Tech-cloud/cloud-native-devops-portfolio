variable "aws_region" {
  description = "AWS region where resources will be created."
  type        = string
  default     = "ap-southeast-1"
}

variable "project_name" {
  description = "Project name used for resource naming."
  type        = string
  default     = "devops-portfolio"
}
