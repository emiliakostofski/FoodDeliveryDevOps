# README - Continuous Integration and Kubernetes Deployment of a Food Delivery Application

Овој проект демонстрира DevOps workflow за трислојна веб апликација (frontend + backend + база) користејќи Docker, CI автоматизација и Kubernetes оркестрација.
Проектот опфаќа:
- Docker контејнеризација
- Docker Compose локална оркестрација
- CI pipeline со GitHub Actions
- Kubernetes deployment со namespace, services, ingress и stateful база


## Вовед

Современите софтверски системи бараат автоматизација, скалабилност и стабилност. DevOps пристапот ги обединува развојот и инфраструктурата со цел побрзо и посигурно испорачување на софтвер.
Во овој проект се имплементира целосен DevOps workflow за постоечка Food Delivery апликација, со фокус на:
- контејнеризација
- автоматизација
- оркестрација
- production-стил деплојување


## Опис на проектот

Проектот користи трислојна веб апликација која се состои од:
- frontend интерфејс
- backend API сервис
- PostgreSQL база на податоци


Апликацијата е поставена во јавен Git репозиториум, контејнеризирана со Docker и оркестрирана локално со Docker Compose. Потоа е имплементиран CI pipeline за автоматско градење и објавување на Docker имиџи. Конечно, сервисите се деплојуваат во Kubernetes кластер со namespace изолација и production-стил мрежна конфигурација.
Апликацијата претставува постоечки проект од друг предмет, што овозможува фокус на инфраструктурните аспекти.

## Технологии и алатки

Во проектот се користат следните алатки:
- Git & GitHub - верзии
- Docker - контејнеризација на сервиси
- Docker Compose - локална оркестрација
- PostgreSQL -  база на податоци
- GitHub Actions - CI автоматизација
- DockerHub - складирање на имиџи
- Kubernetes (k3d/k3s) - оркестрација
- Kubectl - управување со кластер

## Архитектура на системот

Системот следи трислојна архитектура:
Browser -> ingress -> frontend service -> backend service -> PostgreSQL StatefulSet

Компоненти:
- StatefulSet - база со persistent storage
- Deployment - backend и frontend сервиси
- Services - интерна комуникација
- Ingress - надворешен пристап
- Namespace - изолација

## Docker контејнеризација

Frontend и backend сервисите се контејнеризирани преку Dockerfiles. PostgreSQL користи официјален image. 
Контејнеризацијата обезбедува:

- конзистентна околина
- лесно деплојување
- сервисна изолација

## Kubernetes деплојмент

Апликацијата е деплојната во Kubernetes со:
- namespace изолација
- StatefulSet за база
- Deployments за сервиси
- Services за комуникација
- Ingress за надворешен пристап
- Secrets и ConfigMaps за конфигурација

## Локално стартување

- docker compose up
- kubectl apply -f k8s/
- Апликацијата е достапна на: http://food.local/

## Заклучок

Проектот демонстрира целосен DevOps workflow:

Git -> Docker -> Compose -> CI -> Kubernetes

Овој пристап овозможува автоматизација, стабилност и production-стил управување со апликации.








