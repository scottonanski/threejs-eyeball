import * as THREE from 'three';
import {
  GLTFLoader
} from 'three/examples/jsm/loaders/GLTFLoader.js';

import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

let
  canvas,
  scene,
  camera,
  ambientLight,
  directionalLight,
  eyeballGLTFModel,
  controls,
  objectsArray,
  renderer;

function setUp_Canvas() {
  canvas = document.querySelector('.webGl-canvas');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function setUp_Scene() {
  scene = new THREE.Scene();
}

function setUp_Camera() {
  const fieldOfView = 50;
  const nearClipping = 0.1;
  const farClipping = 1000;
  camera = new THREE.PerspectiveCamera(fieldOfView, canvas.width / canvas.height, nearClipping, farClipping);
  camera.position.z = 5;
  objectsArray.push(camera);
}

function setUp_Lights() {
  const ambientLightColor = 0xffffff;
  const ambientLightIntensity = 1;
  ambientLight = new THREE.AmbientLight(ambientLightColor, ambientLightIntensity);

  const directionalLightColor = 0xffffff;
  const directionalLightIntensity = 1;
  directionalLight = new THREE.DirectionalLight(directionalLightColor, directionalLightIntensity);
  directionalLight.position.set(0, 1, 1);
  objectsArray.push(ambientLight, directionalLight);
}

function setUp_Meshes() {
  const box_X = 1;
  const box_Y = 1;
  const box_Z = 1;
  const box_PhongColor = 0x00ff00;
  const box_PhongSpecular = 0xffffff;
  const box_PhongShininess = 100;

  const cubeGeometry = new THREE.BoxGeometry(box_X, box_Y, box_Z);
  const cubeMaterial = new THREE.MeshPhongMaterial({
    color: box_PhongColor,
    shininess: box_PhongShininess,
    shininess: box_PhongShininess  
  });

  cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial);
  objectsArray.push(cubeMesh);
}

function setUp_MainGLTFLoader() {
  const loader = new GLTFLoader();
  loader.load(
    'eyeball.gltf',
    (gltf) => {
      eyeballGLTFModel = gltf.scene;
      eyeballGLTFModel.scale.set(1, 1, 1);
      eyeballGLTFModel.position.set(0, 0, 0);
      scene.add(eyeballGLTFModel);

      console.log("Eye model loaded successfully!"); // Log for confirmation
    },
    undefined, // For onProgress (not necessary here, but can be added if needed)
    (error) => {
      console.error("Error loading the eye model:", error); // Log if there's an error
    }
  );
}

function setUp_Controls() {
  controls = new OrbitControls(camera, renderer.domElement);
}

function setUp_Renderer() {
  renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
  });

  renderer.setSize(canvas.width, canvas.height);
}

function animate() {
  requestAnimationFrame(animate);

  controls.update();

  renderer.render(scene, camera);
}

function addObjectsToScene() {
  for (let object of objectsArray) {
    scene.add(object);
  }
  
  console.log("Scene status after adding objects:", scene);
}

function setUp_ObjectsArray() {
  objectsArray = [];
}

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  camera.aspect = canvas.width / canvas.height;
  camera.updateProjectionMatrix();
  renderer.setSize(canvas.width, canvas.height);
});

setUp_MainGLTFLoader();
setUp_Canvas();
setUp_ObjectsArray();
setUp_Camera();
setUp_Scene();
setUp_Lights();
setUp_Renderer();
setUp_Controls(); 
addObjectsToScene();
animate();