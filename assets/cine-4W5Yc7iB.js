import{a8 as Z,bO as oe}from"./index-AeQl2VJq.js";import{M as Y,aH as le,o as ne,_ as j,X as D,aU as I,V as p,a7 as E,aV as N,aW as J,aX as ue,J as S,s as b,Y as ce,n as ee,N as q,aY as fe,aZ as he,a_ as de,aR as pe,a$ as ve,b0 as me,b1 as ge,b2 as xe,A as be,b3 as Ce,b4 as we,b5 as _e,h as Me,a8 as ye,a9 as Te,C as Se,S as De,$ as Pe,d as Ae,G as Ue,Z as Re,b6 as Ee}from"./three.module-CHoihNH5.js";import{createStudio as Fe}from"./stage-BhOZUKV2.js";import{m as Be}from"./models-DeJCUg3E.js";import{PIECE_MODELS as ze,buildBoard3d as Le}from"./board3d-BYwuE0N9.js";import{p as Ne}from"./glb-DPhUCLhZ.js";const V={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class P{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ie=new le(-1,1,1,-1,0,1);class ke extends ne{constructor(){super(),this.setAttribute("position",new j([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new j([0,2,0,0,2,0],2))}}const Oe=new ke;class G{constructor(e){this._mesh=new Y(Oe,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ie)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class te extends P{constructor(e,r="tDiffuse"){super(),this.textureID=r,this.uniforms=null,this.material=null,e instanceof D?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=I.clone(e.uniforms),this.material=new D({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new G(this.material)}render(e,r,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(r),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class X extends P{constructor(e,r){super(),this.scene=e,this.camera=r,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,r,a){const l=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let i,o;this.inverse?(i=0,o=1):(i=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),s.buffers.stencil.setFunc(l.ALWAYS,i,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(l.EQUAL,1,4294967295),s.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),s.buffers.stencil.setLocked(!0)}}class Qe extends P{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class We{constructor(e,r){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),r===void 0){const a=e.getSize(new p);this._width=a.width,this._height=a.height,r=new E(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:N}),r.texture.name="EffectComposer.rt1"}else this._width=r.width,this._height=r.height;this.renderTarget1=r,this.renderTarget2=r.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new te(V),this.copyPass.material.blending=J,this.timer=new ue}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,r){this.passes.splice(r,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const r=this.passes.indexOf(e);r!==-1&&this.passes.splice(r,1)}isLastEnabledPass(e){for(let r=e+1;r<this.passes.length;r++)if(this.passes[r].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const r=this.renderer.getRenderTarget();let a=!1;for(let l=0,s=this.passes.length;l<s;l++){const i=this.passes[l];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),i.needsSwap){if(a){const o=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}X!==void 0&&(i instanceof X?a=!0:i instanceof Qe&&(a=!1))}}this.renderer.setRenderTarget(r)}reset(e){if(e===void 0){const r=this.renderer.getSize(new p);this._pixelRatio=this.renderer.getPixelRatio(),this._width=r.width,this._height=r.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,r){this._width=e,this._height=r;const a=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(a,l),this.renderTarget2.setSize(a,l);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(a,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ve extends P{constructor(e,r,a=null,l=null,s=null){super(),this.scene=e,this.camera=r,this.overrideMaterial=a,this.clearColor=l,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new S}render(e,r,a){const l=e.autoClear;e.autoClear=!1;let s,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=l}}const Ge={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new S(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class F extends P{constructor(e,r=1,a,l){super(),this.strength=r,this.radius=a,this.threshold=l,this.resolution=e!==void 0?new p(e.x,e.y):new p(256,256),this.clearColor=new S(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new E(s,i,{type:N,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const x=new E(s,i,{type:N,depthBuffer:!1});x.texture.name="UnrealBloomPass.h"+u,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);const M=new E(s,i,{type:N,depthBuffer:!1});M.texture.name="UnrealBloomPass.v"+u,M.texture.generateMipmaps=!1,this.renderTargetsVertical.push(M),s=Math.round(s/2),i=Math.round(i/2)}const o=Ge;this.highPassUniforms=I.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new D({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const n=[6,10,14,18,22];s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(n[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new p(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=r,this.compositeMaterial.uniforms.bloomRadius.value=.1;const g=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=g,this.bloomTintColors=[new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=I.clone(V.uniforms),this.blendMaterial=new D({uniforms:this.copyUniforms,vertexShader:V.vertexShader,fragmentShader:V.fragmentShader,premultipliedAlpha:!0,blending:ce,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new S,this._oldClearAlpha=1,this._basic=new ee,this._fsQuad=new G(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,r){let a=Math.round(e/2),l=Math.round(r/2);this.renderTargetBright.setSize(a,l);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(a,l),this.renderTargetsVertical[s].setSize(a,l),this.separableBlurMaterials[s].uniforms.invSize.value=new p(1/a,1/l),a=Math.round(a/2),l=Math.round(l/2)}render(e,r,a,l,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[n].uniforms.direction.value=F.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[n]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=F.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[n]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const r=[],a=e/3;for(let i=0;i<e;i++)r.push(.39894*Math.exp(-.5*i*i/(a*a))/a);const l=[],s=[];for(let i=1;i<e;i+=2){const o=r[i],n=i+1<e?r[i+1]:0,g=o+n;l.push((i*o+(i+1)*n)/g),s.push(g)}return new D({defines:{KERNEL_PAIRS:l.length},uniforms:{colorTexture:{value:null},invSize:{value:new p(.5,.5)},direction:{value:new p(.5,.5)},centerWeight:{value:r[0]},gaussianOffsets:{value:l},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new D({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}F.BlurDirectionX=new p(1,0);F.BlurDirectionY=new p(0,1);const Q={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};class He extends P{constructor(e,r,a){super(),this.scene=e,this.camera=r;const l=a.focus!==void 0?a.focus:1,s=a.aperture!==void 0?a.aperture:.025,i=a.maxblur!==void 0?a.maxblur:1;this._renderTargetDepth=new E(1,1,{minFilter:q,magFilter:q,type:N}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new fe,this._materialDepth.depthPacking=he,this._materialDepth.blending=J;const o=I.clone(Q.uniforms);o.tDepth.value=this._renderTargetDepth.texture,o.focus.value=l,o.aspect.value=r.aspect,o.aperture.value=s,o.maxblur.value=i,o.nearClip.value=r.near,o.farClip.value=r.far,this.materialBokeh=new D({defines:Object.assign({},Q.defines),uniforms:o,vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader}),this.uniforms=o,this._fsQuad=new G(this.materialBokeh),this._oldClearColor=new S}render(e,r,a){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);const l=e.getClearAlpha(),s=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=a.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(r),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(l),e.autoClear=s}setSize(e,r){this.materialBokeh.uniforms.aspect.value=e/r,this._renderTargetDepth.setSize(e,r)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}}const W={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ke extends P{constructor(){super(),this.isOutputPass=!0,this.uniforms=I.clone(W.uniforms),this.material=new de({name:W.name,uniforms:this.uniforms,vertexShader:W.vertexShader,fragmentShader:W.fragmentShader}),this._fsQuad=new G(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,r,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===me?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ge?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xe?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===be?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ce?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===we?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_e&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(r),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const re=1,$e=2,je=new b(0,1,0),ot={inOut3:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out2:t=>1-(1-t)*(1-t),out3:t=>1-Math.pow(1-t,3),in2:t=>t*t,in3:t=>t*t*t,inOut2:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,smooth:t=>t*t*t*(t*(t*6-15)+10)},se=t=>Math.max(0,Math.min(1,t)),lt=(t,e,r)=>se((t-e)/(r-e));function qe(t){return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function nt(t,e){return`${new Z(t).board().map(a=>{let l="",s=0;for(const i of a){if(!i||e.includes(i.square)){s++;continue}s&&(l+=s),s=0,l+=i.color==="w"?i.type.toUpperCase():i.type}return l+(s||"")}).join("/")} w - - 0 1`}function ut(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),r=e.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,255,255,.5)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,64,64);const a=new Se(t);return a.colorSpace=De,a}function Xe(t,e){const r=[t.r,t.g,t.b].map(s=>s*e/.6),a=[.59719*r[0]+.35458*r[1]+.04823*r[2],.076*r[0]+.90834*r[1]+.01566*r[2],.0284*r[0]+.13383*r[1]+.83777*r[2]].map(s=>(s*(s+.0245786)-90537e-9)/(s*(.983729*s+.432951)+.238081)),l=[1.60475*a[0]-.53108*a[1]-.07367*a[2],-.10208*a[0]+1.10813*a[1]-.00605*a[2],-.00327*a[0]-.07276*a[1]+1.07602*a[2]].map(s=>(s=se(s),s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055));return new b(...l)}const Ze={uniforms:{tDiffuse:{value:null},tDepth:{value:null},tNormal:{value:null},uRes:{value:new p(1,1)},uInkPx:{value:new p(.001,.001)},uDotPx:{value:5},uTime:{value:0},uCA:{value:0},uSpeed:{value:0},uImpact:{value:0},uVig:{value:.8},uInk:{value:0},uPaper:{value:0},uInkStr:{value:.9},uInkCol:{value:new b(.03,.025,.035)},uPaperCol:{value:new b(.94,.91,.84)},uBgDisp:{value:new b(1,1,1)},uNear:{value:.05},uFar:{value:60},uFadeNear:{value:8},uFadeFar:{value:17},uFocus:{value:3},uDof:{value:0},uDim:{value:0},uQ0:{value:new p},uQ1:{value:new p},uQ2:{value:new p},uQ3:{value:new p},uCenter:{value:new p(.5,.5)},uLineScene:{value:0},uLineK:{value:1},uLineT:{value:10},uLineA:{value:new p(.3,.3)},uLineB:{value:new p(.7,.7)},uLineW:{value:1},uLineSeg:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse, tDepth, tNormal;
    uniform vec2 uRes, uInkPx, uCenter, uLineA, uLineB, uQ0, uQ1, uQ2, uQ3;
    uniform float uLineK, uLineT, uLineW, uLineSeg, uLineScene;
    uniform float uDotPx, uTime, uCA, uSpeed, uImpact, uVig, uInk, uPaper, uInkStr, uNear, uFar, uFadeNear, uFadeFar, uFocus, uDof, uDim;
    uniform vec3 uInkCol, uPaperCol, uBgDisp;
    varying vec2 vUv;
    float hash(float n) { return fract(sin(n) * 43758.5453); }
    float hash2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    // 1/Abstand ist auf Ebenen linear im Bild – so erzeugen Brettflächen und schräge Wände keine Linien
    float W(vec2 p) { float d = texture2D(tDepth, p).r; return (uFar - d * (uFar - uNear)) / (uNear * uFar); }
    vec3 N(vec2 p) { return texture2D(tNormal, p).xyz * 2.0 - 1.0; }
    float side(vec2 p, vec2 a, vec2 b) { vec2 e = normalize(b - a); vec2 v = p - a; return e.x * v.y - e.y * v.x; }
    void main() {
      vec2 uv = vUv;
      vec2 dir = uv - uCenter;
      vec2 asp = vec2(uRes.x / uRes.y, 1.0);
      // farbige Ränder (chromatische Aberration), nach außen stärker
      vec2 off = dir * uCA * (0.3 + length(dir * asp));
      vec3 col = vec3(texture2D(tDiffuse, uv + off).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - off).b);

      // Papier und Punktraster (heller Modus): Hintergrund wird Papierweiß, Schatten werden zu Tuschepunkten
      if (uPaper > 0.5) {
        col = min(col / uBgDisp, vec3(1.0)) * uPaperCol;
        float L = dot(col, vec3(0.299, 0.587, 0.114));
        vec2 g = gl_FragCoord.xy / uDotPx;
        g = vec2(g.x + g.y, g.y - g.x) * 0.70710678;
        float r = length(fract(g) - 0.5);
        float shade = clamp((0.66 - L) / 0.66, 0.0, 1.0);
        float rad = 0.66 * sqrt(shade);
        float dotm = (1.0 - smoothstep(rad - 0.09, rad + 0.09, r)) * step(0.02, shade);
        col = mix(col + (uPaperCol - col) * 0.4 * shade, uInkCol, dotm * 0.82);
        col *= 0.975 + 0.025 * hash2(floor(gl_FragCoord.xy * 0.5));
      }

      // Tusche-Umrisse aus Tiefe (Silhouetten) und Normalen (Kanten in der Figur)
      vec2 dx = vec2(uInkPx.x, 0.0), dy = vec2(0.0, uInkPx.y);
      float wc = W(uv), wl = W(uv - dx), wr = W(uv + dx), wd = W(uv - dy), wu = W(uv + dy);
      float wmax = max(max(max(wl, wr), max(wd, wu)), wc);
      float lap = abs(wl + wr + wd + wu - 4.0 * wc) / wmax;
      vec3 nc = N(uv);
      float nd = (1.0 - dot(nc, N(uv - dx))) + (1.0 - dot(nc, N(uv + dx))) + (1.0 - dot(nc, N(uv - dy))) + (1.0 - dot(nc, N(uv + dy)));
      float edge = max(smoothstep(0.05, 0.14, lap), smoothstep(0.45, 0.95, nd));
      float z = 1.0 / wmax;
      float fade = 1.0 - smoothstep(uFadeNear, uFadeFar, z);
      fade *= mix(1.0, 1.0 - smoothstep(1.2, 3.2, abs(z - uFocus)), uDof);
      col = mix(col, uInkCol, edge * fade * uInkStr);

      // Speed-Lines: dünne Strahlen zum Zentrum, flackern 16-mal pro Sekunde
      vec2 q = dir * asp;
      float a = (atan(q.y, q.x) + 3.14159265) / 6.2831853 * 220.0;
      float seg = floor(a);
      float rnd = hash(seg * 1.37 + floor(uTime * 16.0) * 7.13);
      float lineMask = step(0.74, rnd) * smoothstep(0.22, 0.9, length(q)) * smoothstep(0.16, 0.02, abs(fract(a) - 0.5));
      vec3 lineCol = mix(vec3(1.0, 0.97, 0.9), uInkCol, uInk);
      col = mix(col, lineCol, clamp(lineMask * uSpeed * (0.35 + 0.4 * rnd), 0.0, 1.0));

      // Vogelperspektive: nur die Felder um den König bleiben hell
      if (uDim > 0.0) {
        vec2 p = uv * asp;
        float m = min(min(side(p, uQ0 * asp, uQ1 * asp), side(p, uQ1 * asp, uQ2 * asp)), min(side(p, uQ2 * asp, uQ3 * asp), side(p, uQ3 * asp, uQ0 * asp)));
        float inside = smoothstep(-0.003, 0.003, m);
        vec3 dimmed = uPaper > 0.5 ? mix(col, uPaperCol, 0.66) : col * 0.26;
        col = mix(col, dimmed, uDim * (1.0 - inside));
      }

      if (uImpact > 2.5) {
        // Treffer-Bild 3: Negativ, einfarbig warm statt bunt-bläulich
        float lum = 1.0 - dot(col, vec3(0.299, 0.587, 0.114));
        lum = smoothstep(0.06, 0.94, lum);
        col = mix(vec3(0.05, 0.03, 0.02), vec3(1.0, 0.93, 0.82), lum);
      } else if (uImpact > 0.5) {
        // Treffer-Stopp: Bild 1 schwarz mit weißer Schnittlinie, Bild 2 umgekehrt (Papier, Figuren schwarz, Linie trennt sie)
        vec2 p = uv * asp;
        float dl = abs(side(p, uLineA * asp, uLineB * asp));
        if (uImpact < 1.5) {
          // Linie wird von A nach B gezogen (uLineT), uLineK = Helligkeit
          vec2 la = uLineA * asp;
          vec2 lb = uLineB * asp;
          float along = dot(p - la, normalize(lb - la)) / length(lb - la);
          float drawn = 1.0 - smoothstep(uLineT - 0.015, uLineT, along);
          float w = uLineW;
          if (uLineSeg > 0.5) {
            // Enden wie ein Klingenstrich: werden zur Spitze hin dünner und blenden aus
            float tip = smoothstep(0.0, 0.07, along) * smoothstep(1.0, 0.93, along);
            w *= mix(0.25, 1.0, tip);
            drawn *= smoothstep(-0.004, 0.02, along) * smoothstep(1.004, 0.98, along);
          }
          float d = dl / w;
          vec3 line = vec3(clamp((exp(-d * d / 0.000012) * 1.5 + exp(-d * d / 0.0004) * 0.3) * uLineK * drawn, 0.0, 1.0));
          col = max(line, col * uLineScene);
        } else {
          float obj = step(texture2D(tDepth, uv).r, 0.99999);
          vec3 paper = vec3(0.96, 0.94, 0.9);
          col = mix(paper, vec3(0.02), obj);
          col = mix(col, paper, smoothstep(0.004, 0.0018, dl));
        }
      } else {
        float v = smoothstep(1.25, 0.3, length(dir * vec2(asp.x * 0.85, 1.0)) * 1.2);
        col *= mix(1.0, v, uVig);
      }
      gl_FragColor = vec4(col, 1.0);
    }`};function ct({dark:t,lite:e=!1,dof:r=!e,bloom:a=null}){const l=document.createElement("canvas");l.className="cine-canvas";const s=e?Math.min(window.devicePixelRatio||1,1.25):Math.min(window.devicePixelRatio||1,1.75),i=Fe(l,{pixelRatio:s,shadowSize:e?1024:2048,shadowRadius:e?4:6});if(!i)return null;const{renderer:o,scene:n,key:g,rim:u,envTex:x,pmrem:M}=i,m=new Me(40,1,.05,60);m.layers.enableAll();const _=new E(1,1,{depthTexture:new ye(1,1)}),A=new Te,C=new We(o);C.setPixelRatio(s),C.addPass(new Ve(n,m));const U=r?new He(n,m,{focus:3,aperture:.0025,maxblur:.004}):null;U&&C.addPass(U);const[y,H,k]=a||(t?[e?.45:.55,.35,1.35]:[.3,.35,2]),B=new F(new p(256,256),y,H,k);C.addPass(B),C.addPass(new Ke);const z=new te(Ze),v=z.uniforms;v.uInk.value=t?0:1,v.uPaper.value=t?0:1,v.uVig.value=t?.8:.35,v.uInkStr.value=t?.85:.95,v.uInkCol.value.set(...t?[.02,.018,.026]:[.09,.07,.06]),v.tDepth.value=_.depthTexture,v.tNormal.value=_.texture,v.uNear.value=m.near,v.uFar.value=m.far,C.addPass(z);function O(h,d=7.5,f=t?17:19){const c=new S(h);return n.background=c,n.fog=new Pe(c,d,f),v.uBgDisp.value.copy(Xe(c,o.toneMappingExposure)),v.uFadeNear.value=d+.5,v.uFadeFar.value=f,c}function w(h=n){const d=new Set;h.traverse(f=>{if(f.isMesh)for(const c of[f.material].flat())!c||d.has(c)||c.isShaderMaterial||c.transparent||!c.isMeshStandardMaterial||(d.add(c),c.roughnessMap=null,c.roughness=Math.max(c.roughness,c.metalness>.5?.45:.6),c.isMeshPhysicalMaterial&&(c.clearcoat=Math.min(c.clearcoat,.15),c.clearcoatRoughness=Math.max(c.clearcoatRoughness,.55),c.sheen=Math.min(c.sheen,.12)),c.needsUpdate=!0)})}function T(h=n,d=()=>!e){h.traverse(f=>{if(!f.isMesh)return;const c=Array.isArray(f.material)?f.material[0]:f.material;c?.transparent||c?.isShaderMaterial||f.layers.mask===1<<re||(f.castShadow=d(f),f.receiveShadow=!0)})}const R=new S;function K(){o.getClearColor(R);const h=o.getClearAlpha(),d=n.background,f=n.fog;o.shadowMap.autoUpdate=!1,m.layers.set(0),n.overrideMaterial=A,n.background=null,o.setRenderTarget(_),o.setClearColor(8421631,1),o.clear(),o.render(n,m),o.setRenderTarget(null),n.overrideMaterial=null,n.background=d,n.fog=f,o.setClearColor(R,h),m.layers.enableAll(),o.shadowMap.needsUpdate=!0,C.render()}const L=new p;function $(h=window.innerWidth,d=window.innerHeight){o.setSize(h,d,!1),C.setSize(h,d),m.aspect=h/d,m.updateProjectionMatrix(),o.getDrawingBufferSize(L),_.setSize(L.x,L.y);const f=Math.max(1,s*.95);v.uInkPx.value.set(f/L.x,f/L.y),v.uDotPx.value=4.5*s,v.uRes.value.set(h,d)}async function ae(){$();const h=[];n.traverse(d=>!d.visible&&(h.push(d),d.visible=!0)),await(o.compileAsync?o.compileAsync(n,m):o.compile(n,m)),h.forEach(d=>d.visible=!1)}function ie(){C.dispose?.(),_.depthTexture?.dispose(),_.dispose(),A.dispose(),n.traverse(h=>{h.geometry?.dispose(),(Array.isArray(h.material)?h.material:h.material?[h.material]:[]).forEach(f=>{for(const c of Object.values(f.uniforms||{}))c?.value?.isTexture&&c.value.dispose();f.map?.dispose(),f.dispose?.()})}),x.dispose(),M.dispose(),o.dispose(),o.forceContextLoss?.()}return{canvas:l,renderer:o,scene:n,camera:m,key:g,rim:u,composer:C,bokeh:U,bloom:B,U:v,pr:s,lite:e,dark:t,setBackground:O,matte:w,shadows:T,render:K,resize:$,compile:ae,dispose:ie}}async function ft(t,{fen:e,orientation:r="w"}){await Ne(ze);const a=Be(),l=Le(a,{fen:e,orientation:r});t.scene.add(l.root);const s=l.group;return s.children.forEach(i=>!i.userData.code&&i.traverse(o=>o.layers.set($e))),t.scene.updateMatrixWorld(!0),{board:l,G:s,M:a,pieceAt:l.pieceAt,W:i=>s.localToWorld(i.clone())}}function ht(t,e){try{const r=new Z(t);return r.move({from:e.from,to:e.to,promotion:e.promotion}),r.fen()}catch{return null}}function dt({kind:t,cine:e,duration:r,fade:a=.35,still:l,apply:s,html:i="",live:o,reduced:n=!1,cues:g=[]}){const u=document.createElement("div");u.className=`cine cine-${t}${e.dark?"":" is-light"}${n?" is-reduced":""}`,u.setAttribute("aria-hidden","true"),u.append(e.canvas),u.insertAdjacentHTML("beforeend",`<div class="cine-bar top"></div><div class="cine-bar bottom"></div>${i}<button type="button" class="cine-skip">Überspringen ›</button>`);const x=document.createElement("p");return x.className="sr-only",x.setAttribute("role","status"),new Promise(M=>{let m=0,_=0,A=!1,C=!1;const U=new Set;function y(){A||(A=!0,cancelAnimationFrame(m),oe(n?.05:.3),u.classList.add("is-leaving"),setTimeout(H,n?0:220))}function H(){window.removeEventListener("keydown",k,!0),window.removeEventListener("resize",B),window.removeEventListener("hashchange",y),document.removeEventListener("visibilitychange",z),u.remove(),x.remove(),e.dispose(),M(!0)}function k(w){w.preventDefault(),w.stopImmediatePropagation(),y()}const B=()=>{e.resize(),n&&e.render()},z=()=>document.hidden&&y();u.addEventListener("pointerdown",w=>{w.preventDefault(),y()}),window.addEventListener("keydown",k,!0),window.addEventListener("resize",B),window.addEventListener("hashchange",y),document.addEventListener("visibilitychange",z),document.body.append(u,x),e.resize(),x.textContent=`${o} Antippen oder Escape überspringt die Szene.`;const v=(w,T={still:!1})=>{s(w,T),e.render()};if(n){v(l,{still:!0}),u.classList.add("is-on"),setTimeout(()=>y(),2600);return}v(0),requestAnimationFrame(()=>u.classList.add("is-on"));function O(w){if(A||C)return;_||(_=w);const T=(w-_)/1e3;for(const[R,K]of g)if(T>=R&&!U.has(R)){U.add(R);try{K()}catch{}}if(v(T),u.style.opacity=T>r-a?String(Math.max(0,(r-T)/a)):"",T>=r)return y();m=requestAnimationFrame(O)}m=requestAnimationFrame(O)})}function pt(t,e,r,a=null){t.position.copy(e),t.up.copy(je),t.lookAt(r),a!=null&&Math.abs(t.fov-a)>.001&&(t.fov=a,t.updateProjectionMatrix()),t.updateMatrixWorld()}function vt(t,e="",r=""){const a=qe(t.length*7+3),l=22,s=[];for(let o=0;o<l*2;o++){const n=Math.PI*o/l,g=o%2?.74+a()*.06:.96+a()*.08;s.push(`${(120+Math.cos(n)*118*g).toFixed(1)},${(50+Math.sin(n)*48*g).toFixed(1)}`)}const i=[...t].map((o,n)=>`<i style="--i:${n}">${o}</i>`).join("");return`<div class="cine-title ${r}"><svg class="cine-burst" viewBox="0 0 240 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="${s.join(" ")}"/></svg><span class="cine-word">${i}</span>${e?`<span class="cine-sub">${e}</span>`:""}</div>`}function mt(){const t=window.innerWidth/Math.max(1,window.innerHeight);return{asp:t,portrait:t<.95,fit:t<.95?Math.min(1.75,Math.sqrt(.95/t)):1}}function gt(t,e,r,{radius:a=.45,keep:l=[],near:s=1.3}={}){const i=[],o=new Ee(e.clone(),r.clone()),n=new b,g=new b;for(const u of t){if(l.includes(u)||!u.visible)continue;u.getWorldPosition(n),n.y+=.45,o.closestPointToPoint(n,!0,g);const x=o.start.distanceTo(g)/Math.max(1e-6,o.distance()),M=n.distanceTo(e)<s&&x<.75;(g.distanceTo(n)<a&&x<.92||M)&&(u.visible=!1,i.push(u))}return i}function xt(t,e){const r={value:0},a=new ee({color:e,side:Ae,toneMapped:!1});a.onBeforeCompile=i=>{i.uniforms.uWidth=r,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uWidth;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normalize(normal) * uWidth;`)};const l=new Ue;t.updateMatrixWorld(!0);const s=new Re().copy(t.matrixWorld).invert();return t.traverse(i=>{if(!i.isMesh)return;const o=new Y(i.geometry,a);o.matrixAutoUpdate=!1,o.matrix.multiplyMatrices(s,i.matrixWorld),o.layers.set(re),o.userData.sharedGeo=!0,l.add(o)}),t.add(l),{group:l,material:a,setWidth:i=>r.value=i}}const Ye=`
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}`;function Je(t,e=null,r=""){const a=t.clone(),l=t.onBeforeCompile,s=t.customProgramCacheKey.bind(t);return a.onBeforeCompile=(i,o)=>{l.call(a,i,o),e?.(i,o)},a.customProgramCacheKey=()=>`${r}|${s()}`,a}function bt(t,e,r){const a={value:0},l={value:e},s={value:new S(r)};return t.traverse(i=>{if(!i.isMesh)return;const o=Je(i.material,n=>{n.uniforms.uDis=a,n.uniforms.uH=l,n.uniforms.uEdgeCol=s,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDisPos;
uniform float uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDisPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDisPos;
uniform float uDis, uH;
uniform vec3 uEdgeCol;
uniform vec3 uDisBase;
${Ye}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
            float hgt = clamp((vDisPos.y - uDisBase.y) / uH, 0.0, 1.0);
            float nz = snoise(vDisPos * 7.0) * 0.5 + 0.5;
            float v = 0.6 * hgt + 0.4 * nz;
            float cut = 1.0 - uDis * 1.08;
            if (v > cut) discard;
            float rim = smoothstep(cut - 0.07, cut, v);`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, uEdgeCol, rim);`),n.uniforms.uDisBase={value:t.getWorldPosition(new b)}},"dissolve");i.material=o,i.userData.sharedMat=!1}),{setProgress:i=>a.value=i}}export{He as B,We as E,Ze as F,re as L,Ye as N,Ke as O,Ve as R,te as S,F as U,nt as a,ut as b,se as c,Xe as d,ot as e,ct as f,ft as g,pt as h,mt as i,dt as j,$e as k,ht as l,xt as m,gt as n,bt as o,Je as p,vt as q,qe as r,lt as s};
