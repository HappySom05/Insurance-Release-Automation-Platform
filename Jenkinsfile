pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Pulling Source Code'
            }
        }
        stage('Security Scan') {
            steps {
                echo 'Running SonarQube Analysis'
                echo 'Running Trivy Scan'
            }
        }
        stage('Build') {
            steps {
                echo 'Building Application'
                // maven build
            }
        }

        stage('Testing') {
            steps {
                echo 'Executing Test Cases'
                //unit testing
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker Image'
                sh 'docker build -t insurance-app:v2 .'

            }
        }
        stage('Docker Push') {
            steps {
                echo 'Pushing Docker Image to Registry'
            }
        }

        stage('QA Approval') {
            steps {
                echo 'Waiting for QA Sign Off'
            }
        }
        stage('Kubernetes Deployment') {
            steps {
                sh 'kubectl apply -f kubernetes/'
    }
}

    }
}