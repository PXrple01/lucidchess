import{a8 as Z,bN as oe}from"./index-CzV8SYME.js";import{M as Y,aH as le,o as ne,_ as j,X as P,aU as k,V as p,a7 as R,aV as I,aW as J,aX as ue,J as S,s as w,Y as ce,n as ee,N as q,aY as fe,aZ as he,a_ as de,aR as pe,a$ as ve,b0 as me,b1 as ge,b2 as xe,A as be,b3 as Ce,b4 as we,b5 as _e,h as Me,a8 as ye,a9 as Te,C as Se,S as De,$ as Pe,d as Ae,G as Ue,Z as Re,b6 as Ee}from"./three.module-RwHpjRpu.js";import{createStudio as Fe}from"./stage-zH-CFp5C.js";import{m as Be}from"./models-CpJi6T3E.js";import{PIECE_MODELS as ze,buildBoard3d as Le}from"./board3d-DIZvNIY_.js";import{p as Ne}from"./glb-BG57bHu9.js";const G={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class A{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ie=new le(-1,1,1,-1,0,1);class ke extends ne{constructor(){super(),this.setAttribute("position",new j([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new j([0,2,0,0,2,0],2))}}const Oe=new ke;class H{constructor(e){this._mesh=new Y(Oe,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ie)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class te extends A{constructor(e,r="tDiffuse"){super(),this.textureID=r,this.uniforms=null,this.material=null,e instanceof P?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=k.clone(e.uniforms),this.material=new P({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new H(this.material)}render(e,r,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(r),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class X extends A{constructor(e,r){super(),this.scene=e,this.camera=r,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,r,a){const l=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let i,o;this.inverse?(i=0,o=1):(i=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),s.buffers.stencil.setFunc(l.ALWAYS,i,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(l.EQUAL,1,4294967295),s.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),s.buffers.stencil.setLocked(!0)}}class Qe extends A{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class We{constructor(e,r){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),r===void 0){const a=e.getSize(new p);this._width=a.width,this._height=a.height,r=new R(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:I}),r.texture.name="EffectComposer.rt1"}else this._width=r.width,this._height=r.height;this.renderTarget1=r,this.renderTarget2=r.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new te(G),this.copyPass.material.blending=J,this.timer=new ue}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,r){this.passes.splice(r,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const r=this.passes.indexOf(e);r!==-1&&this.passes.splice(r,1)}isLastEnabledPass(e){for(let r=e+1;r<this.passes.length;r++)if(this.passes[r].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const r=this.renderer.getRenderTarget();let a=!1;for(let l=0,s=this.passes.length;l<s;l++){const i=this.passes[l];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),i.needsSwap){if(a){const o=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}X!==void 0&&(i instanceof X?a=!0:i instanceof Qe&&(a=!1))}}this.renderer.setRenderTarget(r)}reset(e){if(e===void 0){const r=this.renderer.getSize(new p);this._pixelRatio=this.renderer.getPixelRatio(),this._width=r.width,this._height=r.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,r){this._width=e,this._height=r;const a=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(a,l),this.renderTarget2.setSize(a,l);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(a,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ve extends A{constructor(e,r,a=null,l=null,s=null){super(),this.scene=e,this.camera=r,this.overrideMaterial=a,this.clearColor=l,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new S}render(e,r,a){const l=e.autoClear;e.autoClear=!1;let s,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=l}}const Ge={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new S(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class E extends A{constructor(e,r=1,a,l){super(),this.strength=r,this.radius=a,this.threshold=l,this.resolution=e!==void 0?new p(e.x,e.y):new p(256,256),this.clearColor=new S(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new R(s,i,{type:I,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){const f=new R(s,i,{type:I,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+m,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const C=new R(s,i,{type:I,depthBuffer:!1});C.texture.name="UnrealBloomPass.v"+m,C.texture.generateMipmaps=!1,this.renderTargetsVertical.push(C),s=Math.round(s/2),i=Math.round(i/2)}const o=Ge;this.highPassUniforms=k.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new P({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const n=[6,10,14,18,22];s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(n[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new p(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=r,this.compositeMaterial.uniforms.bloomRadius.value=.1;const v=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=v,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=k.clone(G.uniforms),this.blendMaterial=new P({uniforms:this.copyUniforms,vertexShader:G.vertexShader,fragmentShader:G.fragmentShader,premultipliedAlpha:!0,blending:ce,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new S,this._oldClearAlpha=1,this._basic=new ee,this._fsQuad=new H(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,r){let a=Math.round(e/2),l=Math.round(r/2);this.renderTargetBright.setSize(a,l);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(a,l),this.renderTargetsVertical[s].setSize(a,l),this.separableBlurMaterials[s].uniforms.invSize.value=new p(1/a,1/l),a=Math.round(a/2),l=Math.round(l/2)}render(e,r,a,l,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[n].uniforms.direction.value=E.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[n]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=E.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[n]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const r=[],a=e/3;for(let i=0;i<e;i++)r.push(.39894*Math.exp(-.5*i*i/(a*a))/a);const l=[],s=[];for(let i=1;i<e;i+=2){const o=r[i],n=i+1<e?r[i+1]:0,v=o+n;l.push((i*o+(i+1)*n)/v),s.push(v)}return new P({defines:{KERNEL_PAIRS:l.length},uniforms:{colorTexture:{value:null},invSize:{value:new p(.5,.5)},direction:{value:new p(.5,.5)},centerWeight:{value:r[0]},gaussianOffsets:{value:l},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new P({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}E.BlurDirectionX=new p(1,0);E.BlurDirectionY=new p(0,1);const W={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};class He extends A{constructor(e,r,a){super(),this.scene=e,this.camera=r;const l=a.focus!==void 0?a.focus:1,s=a.aperture!==void 0?a.aperture:.025,i=a.maxblur!==void 0?a.maxblur:1;this._renderTargetDepth=new R(1,1,{minFilter:q,magFilter:q,type:I}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new fe,this._materialDepth.depthPacking=he,this._materialDepth.blending=J;const o=k.clone(W.uniforms);o.tDepth.value=this._renderTargetDepth.texture,o.focus.value=l,o.aspect.value=r.aspect,o.aperture.value=s,o.maxblur.value=i,o.nearClip.value=r.near,o.farClip.value=r.far,this.materialBokeh=new P({defines:Object.assign({},W.defines),uniforms:o,vertexShader:W.vertexShader,fragmentShader:W.fragmentShader}),this.uniforms=o,this._fsQuad=new H(this.materialBokeh),this._oldClearColor=new S}render(e,r,a){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);const l=e.getClearAlpha(),s=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=a.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(r),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(l),e.autoClear=s}setSize(e,r){this.materialBokeh.uniforms.aspect.value=e/r,this._renderTargetDepth.setSize(e,r)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}}const V={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ke extends A{constructor(){super(),this.isOutputPass=!0,this.uniforms=k.clone(V.uniforms),this.material=new de({name:V.name,uniforms:this.uniforms,vertexShader:V.vertexShader,fragmentShader:V.fragmentShader}),this._fsQuad=new H(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,r,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===me?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ge?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xe?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===be?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ce?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===we?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_e&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(r),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const re=1,$e=2,je=new w(0,1,0),ot={inOut3:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out2:t=>1-(1-t)*(1-t),out3:t=>1-Math.pow(1-t,3),in2:t=>t*t,in3:t=>t*t*t,inOut2:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,smooth:t=>t*t*t*(t*(t*6-15)+10)},se=t=>Math.max(0,Math.min(1,t)),lt=(t,e,r)=>se((t-e)/(r-e));function qe(t){return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function nt(t,e){return`${new Z(t).board().map(a=>{let l="",s=0;for(const i of a){if(!i||e.includes(i.square)){s++;continue}s&&(l+=s),s=0,l+=i.color==="w"?i.type.toUpperCase():i.type}return l+(s||"")}).join("/")} w - - 0 1`}function ut(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),r=e.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,255,255,.5)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,64,64);const a=new Se(t);return a.colorSpace=De,a}function Xe(t,e){const r=[t.r,t.g,t.b].map(s=>s*e/.6),a=[.59719*r[0]+.35458*r[1]+.04823*r[2],.076*r[0]+.90834*r[1]+.01566*r[2],.0284*r[0]+.13383*r[1]+.83777*r[2]].map(s=>(s*(s+.0245786)-90537e-9)/(s*(.983729*s+.432951)+.238081)),l=[1.60475*a[0]-.53108*a[1]-.07367*a[2],-.10208*a[0]+1.10813*a[1]-.00605*a[2],-.00327*a[0]-.07276*a[1]+1.07602*a[2]].map(s=>(s=se(s),s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055));return new w(...l)}const Ze={uniforms:{tDiffuse:{value:null},tDepth:{value:null},tNormal:{value:null},uRes:{value:new p(1,1)},uInkPx:{value:new p(.001,.001)},uDotPx:{value:5},uTime:{value:0},uCA:{value:0},uSpeed:{value:0},uImpact:{value:0},uVig:{value:.8},uInk:{value:0},uPaper:{value:0},uInkStr:{value:.9},uInkCol:{value:new w(.03,.025,.035)},uPaperCol:{value:new w(.94,.91,.84)},uBgDisp:{value:new w(1,1,1)},uNear:{value:.05},uFar:{value:60},uFadeNear:{value:8},uFadeFar:{value:17},uFocus:{value:3},uDof:{value:0},uDim:{value:0},uQ0:{value:new p},uQ1:{value:new p},uQ2:{value:new p},uQ3:{value:new p},uCenter:{value:new p(.5,.5)},uLineScene:{value:0},uLineK:{value:1},uLineT:{value:10},uLineA:{value:new p(.3,.3)},uLineB:{value:new p(.7,.7)},uLineW:{value:1},uLineSeg:{value:0}},vertexShader:`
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
    }`};function ct({dark:t,lite:e=!1,dof:r=!e,bloom:a=null}){const l=document.createElement("canvas");l.className="cine-canvas";const s=e?Math.min(window.devicePixelRatio||1,1.25):Math.min(window.devicePixelRatio||1,1.75),i=Fe(l,{pixelRatio:s,shadowSize:e?1024:2048,shadowRadius:e?4:6});if(!i)return null;const{renderer:o,scene:n,key:v,rim:m,envTex:f,pmrem:C}=i,x=new Me(40,1,.05,60);x.layers.enableAll();const M=new R(1,1,{depthTexture:new ye(1,1)}),U=new Te,b=new We(o);b.setPixelRatio(s),b.addPass(new Ve(n,x));const F=r?new He(n,x,{focus:3,aperture:.0025,maxblur:.004}):null;F&&b.addPass(F);const[O,T,K]=a||(t?[e?.45:.55,.35,1.35]:[.3,.35,2]),B=new E(new p(256,256),O,T,K);b.addPass(B),b.addPass(new Ke);const z=new te(Ze),g=z.uniforms;g.uInk.value=t?0:1,g.uPaper.value=t?0:1,g.uVig.value=t?.8:.35,g.uInkStr.value=t?.85:.95,g.uInkCol.value.set(...t?[.02,.018,.026]:[.09,.07,.06]),g.tDepth.value=M.depthTexture,g.tNormal.value=M.texture,g.uNear.value=x.near,g.uFar.value=x.far,b.addPass(z);function L(h,d=7.5,c=t?17:19){const u=new S(h);return n.background=u,n.fog=new Pe(u,d,c),g.uBgDisp.value.copy(Xe(u,o.toneMappingExposure)),g.uFadeNear.value=d+.5,g.uFadeFar.value=c,u}function Q(h=n){const d=new Set;h.traverse(c=>{if(c.isMesh)for(const u of[c.material].flat())!u||d.has(u)||u.isShaderMaterial||u.transparent||!u.isMeshStandardMaterial||(d.add(u),u.roughnessMap=null,u.roughness=Math.max(u.roughness,u.metalness>.5?.45:.6),u.isMeshPhysicalMaterial&&(u.clearcoat=Math.min(u.clearcoat,.15),u.clearcoatRoughness=Math.max(u.clearcoatRoughness,.55),u.sheen=Math.min(u.sheen,.12)),u.needsUpdate=!0)})}function _(h=n,d=()=>!e){h.traverse(c=>{if(!c.isMesh)return;const u=Array.isArray(c.material)?c.material[0]:c.material;u?.transparent||u?.isShaderMaterial||c.layers.mask===1<<re||(c.castShadow=d(c),c.receiveShadow=!0)})}const y=new S;function N(){o.getClearColor(y);const h=o.getClearAlpha(),d=n.background,c=n.fog;o.shadowMap.autoUpdate=!1,x.layers.set(0),n.overrideMaterial=U,n.background=null,o.setRenderTarget(M),o.setClearColor(8421631,1),o.clear(),o.render(n,x),o.setRenderTarget(null),n.overrideMaterial=null,n.background=d,n.fog=c,o.setClearColor(y,h),x.layers.enableAll(),o.shadowMap.needsUpdate=!0,b.render()}const D=new p;function $(h=window.innerWidth,d=window.innerHeight){o.setSize(h,d,!1),b.setSize(h,d),x.aspect=h/d,x.updateProjectionMatrix(),o.getDrawingBufferSize(D),M.setSize(D.x,D.y);const c=Math.max(1,s*.95);g.uInkPx.value.set(c/D.x,c/D.y),g.uDotPx.value=4.5*s,g.uRes.value.set(h,d)}async function ae(){$();const h=[];n.traverse(d=>!d.visible&&(h.push(d),d.visible=!0)),await(o.compileAsync?o.compileAsync(n,x):o.compile(n,x)),h.forEach(d=>d.visible=!1)}function ie(){b.dispose?.(),M.depthTexture?.dispose(),M.dispose(),U.dispose(),n.traverse(h=>{h.geometry?.dispose(),(Array.isArray(h.material)?h.material:h.material?[h.material]:[]).forEach(c=>{for(const u of Object.values(c.uniforms||{}))u?.value?.isTexture&&u.value.dispose();c.map?.dispose(),c.dispose?.()})}),f.dispose(),C.dispose(),o.dispose(),o.forceContextLoss?.()}return{canvas:l,renderer:o,scene:n,camera:x,key:v,rim:m,composer:b,bokeh:F,bloom:B,U:g,pr:s,lite:e,dark:t,setBackground:L,matte:Q,shadows:_,render:N,resize:$,compile:ae,dispose:ie}}async function ft(t,{fen:e,orientation:r="w"}){await Ne(ze);const a=Be(),l=Le(a,{fen:e,orientation:r});t.scene.add(l.root);const s=l.group;return s.children.forEach(i=>!i.userData.code&&i.traverse(o=>o.layers.set($e))),t.scene.updateMatrixWorld(!0),{board:l,G:s,M:a,pieceAt:l.pieceAt,W:i=>s.localToWorld(i.clone())}}function ht(t,e){try{const r=new Z(t);return r.move({from:e.from,to:e.to,promotion:e.promotion}),r.fen()}catch{return null}}function dt({kind:t,cine:e,duration:r,fade:a=.35,still:l,apply:s,html:i="",overlay:o,live:n,reduced:v=!1,cues:m=[]}){const f=document.createElement("div");f.className=`cine cine-${t}${e.dark?"":" is-light"}${v?" is-reduced":""}`,f.setAttribute("aria-hidden","true"),f.append(e.canvas),f.insertAdjacentHTML("beforeend",`<div class="cine-bar top"></div><div class="cine-bar bottom"></div>${i}<button type="button" class="cine-skip">Überspringen ›</button>`),o&&f.append(o);const C=document.createElement("p");return C.className="sr-only",C.setAttribute("role","status"),new Promise(x=>{let M=0,U=0,b=!1,F=!1;const O=new Set;function T(){b||(b=!0,cancelAnimationFrame(M),oe(v?.05:.3),f.classList.add("is-leaving"),setTimeout(K,v?0:220))}function K(){window.removeEventListener("keydown",B,!0),window.removeEventListener("resize",z),window.removeEventListener("hashchange",T),document.removeEventListener("visibilitychange",g),f.remove(),C.remove(),e.dispose(),x(!0)}function B(_){_.preventDefault(),_.stopImmediatePropagation(),T()}const z=()=>{e.resize(),v&&e.render()},g=()=>document.hidden&&T();f.addEventListener("pointerdown",_=>{_.preventDefault(),T()}),window.addEventListener("keydown",B,!0),window.addEventListener("resize",z),window.addEventListener("hashchange",T),document.addEventListener("visibilitychange",g),document.body.append(f,C),e.resize(),C.textContent=`${n} Antippen oder Escape überspringt die Szene.`;const L=(_,y={still:!1})=>{s(_,y),e.render()};if(v){L(l,{still:!0}),f.classList.add("is-on"),setTimeout(()=>T(),2600);return}L(0),requestAnimationFrame(()=>f.classList.add("is-on"));function Q(_){if(b||F)return;U||(U=_);const y=(_-U)/1e3;for(const[N,D]of m)if(y>=N&&!O.has(N)){O.add(N);try{D()}catch{}}if(L(y),f.style.opacity=y>r-a?String(Math.max(0,(r-y)/a)):"",y>=r)return T();M=requestAnimationFrame(Q)}M=requestAnimationFrame(Q)})}function pt(t,e,r,a=null){t.position.copy(e),t.up.copy(je),t.lookAt(r),a!=null&&Math.abs(t.fov-a)>.001&&(t.fov=a,t.updateProjectionMatrix()),t.updateMatrixWorld()}function vt(t,e="",r=""){const a=qe(t.length*7+3),l=22,s=[];for(let o=0;o<l*2;o++){const n=Math.PI*o/l,v=o%2?.74+a()*.06:.96+a()*.08;s.push(`${(120+Math.cos(n)*118*v).toFixed(1)},${(50+Math.sin(n)*48*v).toFixed(1)}`)}const i=[...t].map((o,n)=>`<i style="--i:${n}">${o}</i>`).join("");return`<div class="cine-title ${r}"><svg class="cine-burst" viewBox="0 0 240 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="${s.join(" ")}"/></svg><span class="cine-word">${i}</span>${e?`<span class="cine-sub">${e}</span>`:""}</div>`}function mt(){const t=window.innerWidth/Math.max(1,window.innerHeight);return{asp:t,portrait:t<.95,fit:t<.95?Math.min(1.75,Math.sqrt(.95/t)):1}}function gt(t,e,r,{radius:a=.45,keep:l=[],near:s=1.3}={}){const i=[],o=new Ee(e.clone(),r.clone()),n=new w,v=new w;for(const m of t){if(l.includes(m)||!m.visible)continue;m.getWorldPosition(n),n.y+=.45,o.closestPointToPoint(n,!0,v);const f=o.start.distanceTo(v)/Math.max(1e-6,o.distance()),C=n.distanceTo(e)<s&&f<.75;(v.distanceTo(n)<a&&f<.92||C)&&(m.visible=!1,i.push(m))}return i}function xt(t,e){const r={value:0},a=new ee({color:e,side:Ae,toneMapped:!1});a.onBeforeCompile=i=>{i.uniforms.uWidth=r,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
gl_FragColor.rgb = mix(gl_FragColor.rgb, uEdgeCol, rim);`),n.uniforms.uDisBase={value:t.getWorldPosition(new w)}},"dissolve");i.material=o,i.userData.sharedMat=!1}),{setProgress:i=>a.value=i}}export{He as B,We as E,Ze as F,re as L,Ye as N,Ke as O,Ve as R,te as S,E as U,nt as a,ut as b,se as c,Xe as d,ot as e,ct as f,ft as g,pt as h,mt as i,dt as j,$e as k,ht as l,xt as m,gt as n,bt as o,Je as p,vt as q,qe as r,lt as s};
